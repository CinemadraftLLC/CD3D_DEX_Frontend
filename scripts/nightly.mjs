// Random cases nobody thought of, for MINUTES (default 5). Ends with 0 when every rule held, 2 when one broke.
//   node --import ./test/hooks.mjs scripts/nightly.mjs
import assert from 'node:assert/strict';
import { randomInt } from 'node:crypto';
import { quoteOfWeek } from '../components/week.js';
import { supply } from '../components/supply.js';

const until = Date.now() + Number(process.env.MINUTES ?? 5) * 60000;
const pick = (list) => list[randomInt(list.length)];
const junk = () => pick([null, undefined, '', '0x', 'zz', -1, 0, 1e30, {}, [], '0x' + 'f'.repeat(64),
  '0x' + (BigInt(randomInt(2 ** 47)) * BigInt(randomInt(1, 2 ** 30))).toString(16)]);
let cases = 0, last;
const clock = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', hourCycle: 'h23' });
// One week later on a Pacific clock, which is an hour more or less than 168 hours when the clocks change.
const weekLater = (when) => {
  const later = new Date(when.getTime() + 7 * 86400000);
  const shift = ((Number(clock.format(when)) - Number(clock.format(later)) + 36) % 24) - 12;
  return new Date(later.getTime() + shift * 3600000);
};
try {
  while (Date.now() < until) {
    // The quote: always a real one, the same all week, the next one a week later.
    const count = randomInt(1, 60);
    const when = new Date(Date.UTC(2026, 0, 1) + randomInt(0, 2 ** 40));
    last = { count, when };
    const i = quoteOfWeek(count, when);
    assert.ok(Number.isInteger(i) && i >= 0 && i < count);
    // 1 AM happens twice or not at all when clocks change, and never moves the week: weeks turn at midnight.
    assert.equal(quoteOfWeek(count, weekLater(when)), (i + 1) % count);
    // The burn count: whatever the network says, the page shows something believable.
    if (cases % 200 === 0) {
      const result = junk();
      last = { result };
      globalThis.fetch = async () => { if (randomInt(10) === 0) throw new Error('down'); return { json: async () => pick([{ result }, {}, null, { error: 1 }]) }; };
      const { burned, asOf } = await supply();
      assert.ok(burned >= 40766421 && burned <= 100000000 && typeof asOf === 'string');
    }
    cases += 1;
    if (cases % 500 === 0) await new Promise((r) => setImmediate(r));
  }
} catch (error) {
  console.log('A rule broke:', error.message, JSON.stringify(last, (k, v) => (typeof v === 'bigint' ? String(v) : v)));
  process.exit(2);
}
console.log(`Every rule held over ${cases} cases.`);
