// What must stay true of the site, whoever edits it.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import quotes from '../components/quotes.json' with { type: 'json' };
import pins from '../security/pins.json' with { type: 'json' };
import * as site from '../components/site.js';
import { quoteOfWeek } from '../components/week.js';
import { supply } from '../components/supply.js';
import config from '../next.config.js';

const read = (file) => readFileSync(file, 'utf8');
const source = ['app', 'components'].flatMap((folder) =>
  readdirSync(folder, { recursive: true }).filter((f) => f.endsWith('.js')).map((f) => read(`${folder}/${f}`))).join('\n');

test('the token address is the real one', () => {
  assert.equal(site.CONTRACT, pins.contract);
});

test('every link and form on the site goes to an address on our list', () => {
  const inCode = [...Object.values(site.LINKS), ...site.COMMUNITY.map((c) => c[1]), ...site.WHITEPAPERS.map((w) => w[1])];
  const written = [...source.matchAll(/(?:href|action)="(https:[^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual([...inCode, ...written].filter((url) => !pins.links.includes(url)), []);
});

test('the audit file is the one we published', () => {
  assert.equal(createHash('sha384').update(readFileSync('public/docs/cd3d-audit-2021.pdf')).digest('hex'), pins.auditSha384);
});

test('the site never asks for a wallet or runs a script from somewhere else', () => {
  assert.doesNotMatch(source, /window\.ethereum|eth_requestAccounts|eth_sendTransaction|personal_sign|walletconnect/i);
  assert.doesNotMatch(source, /<script[^>]+src=|dangerouslySetInnerHTML/);
});

test('the fee on a sale is stated as 25% in total', () => {
  assert.match(source, /Selling costs 25% in total/);
  assert.match(source, /Total fee on a sale into ApeSwap/);
});

test('no dead ApeSwap buy button comes back', () => {
  assert.doesNotMatch(source, /apeswap\.finance\/swap/i);
});

test('the site never claims to be quantum proof', () => {
  assert.doesNotMatch(source, /quantum[- ]?(proof|safe\b)/i);
});

test('the privacy contact is ours', () => {
  assert.match(source, /mailto:privacy@cd3d\.app/);
});

test('security.txt has more than thirty days left', () => {
  const expires = /^Expires: (.+)$/m.exec(read('public/.well-known/security.txt'))[1];
  assert.ok(new Date(expires) - Date.now() > 30 * 86400000, `expires ${expires}`);
});

test('the browser is told to refuse anything from elsewhere', async () => {
  const [{ headers }] = await config.headers();
  const h = Object.fromEntries(headers.map((x) => [x.key, x.value]));
  // The whole rule, so that nothing can be added or dropped without someone meaning to.
  assert.equal(h['Content-Security-Policy'], "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src https://www.youtube-nocookie.com; form-action 'self' https://*.list-manage.com; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; upgrade-insecure-requests");
  assert.equal(h['X-Content-Type-Options'], 'nosniff');
  assert.equal(h['X-Frame-Options'], 'DENY');
});

test('every quote is complete', () => {
  assert.ok(quotes.length > 0);
  for (const q of quotes) assert.ok(q.q && q.who && q.film && q.year, JSON.stringify(q));
});

test('the quote changes on Monday at midnight Pacific, not before', () => {
  const sunday = quoteOfWeek(1000, new Date('2027-01-04T07:59:59Z'));
  const monday = quoteOfWeek(1000, new Date('2027-01-04T08:00:00Z'));
  assert.equal(monday, sunday + 1);
  assert.equal(quoteOfWeek(1000, new Date('2027-01-11T07:59:59Z')), monday);
});

const answers = (result) => { globalThis.fetch = async () => ({ json: async () => ({ result }) }); };
const word = (tokens) => '0x' + (BigInt(tokens) * 1000000000n).toString(16);

test('the burn count is asked of the right place, about our token and the burn address', async () => {
  let asked;
  globalThis.fetch = async (url, init) => { asked = { url, call: JSON.parse(init.body) }; throw new Error('enough'); };
  await supply();
  assert.equal(asked.url, 'https://bsc-rpc.publicnode.com');
  assert.deepEqual(asked.call.params[0], { to: pins.contract, data: '0x70a08231' + 'dead'.padStart(64, '0') });
});

test('a believable burn count from the network is shown', async () => {
  answers(word(40766421));
  assert.notEqual((await supply()).asOf, 'December 30, 2026');
  answers(word(41000000));
  assert.equal((await supply()).burned, 41000000);
  answers(word(100000000));
  assert.equal((await supply()).burned, 100000000);
});

test('an unbelievable or broken answer falls back to the dated reading', async () => {
  for (const bad of [word(1), word(100000001), 'nonsense', null]) {
    answers(bad);
    assert.equal((await supply()).asOf, 'December 30, 2026', String(bad));
  }
  globalThis.fetch = async () => { throw new Error('down'); };
  assert.equal((await supply()).burned, 40766421);
});
