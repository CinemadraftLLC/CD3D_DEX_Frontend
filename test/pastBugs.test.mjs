import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('every bug in security/bugs.txt still has its test', () => {
  const entries = readFileSync('security/bugs.txt', 'utf8').split(/^Bug: /m).slice(1);
  assert.ok(entries.length >= 2);
  for (const entry of entries) {
    const tests = [...entry.matchAll(/^Test: (\S+): (.+)$/gm)];
    assert.ok(tests.length && /^Look: /m.test(entry), entry);
    for (const [, file, words] of tests) assert.ok(readFileSync(file, 'utf8').includes(words.trim()), words);
  }
});
