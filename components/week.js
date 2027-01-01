// Which quote is on the marquee: one per week, changing Monday 12:00 AM Pacific.
export function quoteOfWeek(count, now = new Date()) {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(now).split('-').map(Number);
  const day = Date.UTC(y, m - 1, d) / 86400000; // day 0 (1/1/1970) was a Thursday
  return Math.floor((day + 3) / 7) % count;
}
