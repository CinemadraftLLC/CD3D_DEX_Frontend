// Breaks the code on purpose, one change at a time, and lists the changes no test noticed. It tests our tests.
// Works in a temporary copy that it deletes.   node scripts/break.mjs
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const FILES = ['components/week.js', 'components/supply.js', 'components/site.js', 'next.config.js'];
const SWAPS = [[/ >= /g, ' > '], [/ <= /g, ' < '], [/ \+ /g, ' - '], [/ \/ /g, ' * '], [/ % /g, ' / '], [/ && /g, ' || '],
  [/'DENY'/g, "'SAMEORIGIN'"], [/'nosniff'/g, "''"], [/"[a-z-]+-(src|uri|action|ancestors) [^"]*",/g, ''], [/0x9108c36DC1DC/g, '0x9108c36DC1DD'], [/https:\/\//g, 'https://evil.']];

const copy = mkdtempSync(path.join(tmpdir(), 'break-'));
try {
  for (const name of ['app', 'components', 'public', 'security', 'test', 'next.config.js', 'package.json']) cpSync(name, path.join(copy, name), { recursive: true });
  const run = () => spawnSync('npm', ['test'], { cwd: copy, timeout: 60000 }).status === 0;
  if (!run()) throw new Error('the tests fail before anything is broken');
  let planted = 0;
  const missed = [];
  for (const file of FILES) {
    const text = readFileSync(path.join(copy, file), 'utf8');
    for (const [pattern, other] of SWAPS) {
      for (const found of text.matchAll(pattern)) {
        writeFileSync(path.join(copy, file), text.slice(0, found.index) + other + text.slice(found.index + found[0].length));
        planted += 1;
        if (run()) missed.push(`${file}:${text.slice(0, found.index).split('\n').length}  ${found[0].trim()}  became  ${other.trim() || '(removed)'}`);
      }
    }
    writeFileSync(path.join(copy, file), text);
  }
  console.log(`${planted} bugs planted, ${planted - missed.length} caught, ${missed.length} missed.`);
  for (const line of missed) console.log('  ' + line);
} finally {
  rmSync(copy, { recursive: true, force: true });
}
