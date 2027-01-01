// The tools of the nightly security review. security/routine.txt says when to use them.
//   node scripts/security.mjs look
// Checks packages against known problems, then compares the live site and its address records with security/pins.json.
// Ends with 0 when all is clean, 2 when something needs a look, and 1 when a check could not run.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const pins = JSON.parse(readFileSync('security/pins.json', 'utf8'));
const SITE = process.env.SITE ?? 'https://cd3d.app';
const found = [], failed = [];

const get = async (url, init) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000), ...init });
  if (!response.ok && response.status !== 307) throw new Error(`${url} answered ${response.status}`);
  return response;
};
const check = async (name, job) => {
  try { await job(); console.log(`ran: ${name}`); } catch (error) { failed.push(`${name}: ${error.message} ${error.cause?.code ?? ''}`); }
};
const same = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());

await check('packages', async () => {
  const inUse = {};
  for (const [folder, { version }] of Object.entries(JSON.parse(readFileSync('package-lock.json', 'utf8')).packages)) {
    const name = folder.split('node_modules/').at(-1);
    if (name && version) (inUse[name] ??= new Set()).add(version);
  }
  const body = JSON.stringify(Object.fromEntries(Object.entries(inUse).map(([n, v]) => [n, [...v]])));
  const advisories = await (await get('https://registry.npmjs.org/-/npm/v1/security/advisories/bulk', { method: 'POST', headers: { 'content-type': 'application/json' }, body })).json();
  for (const [name, list] of Object.entries(advisories)) for (const a of list) found.push(`npm ${name} (${a.severity}): ${a.title} ${a.url}`);
  for (const name of ['next', 'react', 'react-dom']) {
    const latest = execFileSync('npm', ['view', name, 'version'], { encoding: 'utf8' }).trim();
    const ours = [...inUse[name]].join(', ');
    if (ours !== latest) console.log(`note: ${name} is ${ours}, newest is ${latest}`);
  }
});

await check('live site', async () => {
  const page = await get(SITE);
  const html = await page.text();
  const wanted = { 'content-security-policy': /default-src 'self'.*base-uri 'none'.*object-src 'none'.*frame-ancestors 'none'/, 'x-content-type-options': /nosniff/, 'x-frame-options': /DENY/, 'strict-transport-security': /max-age=\d{7,}/, 'referrer-policy': /strict-origin/, 'permissions-policy': /camera=\(\)/ };
  for (const [name, value] of Object.entries(wanted)) if (!value.test(page.headers.get(name) ?? '')) found.push(`Live site: ${name} is missing or weaker than it should be`);
  const privacy = await (await get(`${SITE}/privacy`)).text();
  const links = [...(html + privacy).matchAll(/(?:href|action|src)="(https?:[^"]+)"/g)].map((m) => m[1].replaceAll('&amp;', '&'));
  for (const url of new Set(links)) if (!pins.links.includes(url) && !url.startsWith('https://cd3d.app')) found.push(`Live site: a link nobody listed, ${url}`);
  for (const address of new Set(html.match(/0x[0-9a-fA-F]{40}\b/g) ?? [])) if (address.toLowerCase() !== pins.contract.toLowerCase()) found.push(`Live site: a wallet address nobody listed, ${address}`);
  if (!html.includes(pins.contract)) found.push('Live site: our token address is missing from the page');
  const audit = Buffer.from(await (await get(`${SITE}/docs/cd3d-audit-2021.pdf`)).arrayBuffer());
  if (createHash('sha384').update(audit).digest('hex') !== pins.auditSha384) found.push('Live site: the audit file is not the one we published');
  await get(`${SITE}/.well-known/security.txt`);
});

await check('address records', async () => {
  const ask = async (type) => ((await (await get(`https://dns.google/resolve?name=cd3d.app&type=${type}`)).json()).Answer ?? []).map((a) => a.data);
  if (!same(await ask('NS'), pins.nameservers)) found.push('DNS: the nameservers changed');
  if (!same(await ask('CAA'), pins.caa)) found.push('DNS: who may issue our certificates changed');
  if (!same(await ask('MX'), pins.mx)) found.push('DNS: where our email goes changed');
});

for (const line of found) console.log(`FOUND  ${line}`);
for (const line of failed) console.log(`DID NOT RUN  ${line}`);
console.log(`${found.length} to look at, ${failed.length} checks did not run.`);
process.exit(failed.length ? 1 : found.length ? 2 : 0);
