import { CONTRACT } from './site';

// Burn-address balance, read from BNB Smart Chain and refreshed hourly. Falls back to a dated reading.
const FALLBACK = { burned: 40766421, asOf: 'December 30, 2026' };

export async function supply() {
  try {
    const res = await fetch('https://bsc-rpc.publicnode.com', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_call', params: [{ to: CONTRACT, data: '0x70a08231' + '000000000000000000000000000000000000000000000000000000000000dead' }, 'latest'] }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    const burned = Number(BigInt((await res.json()).result) / 1000000000n);
    if (!(burned >= FALLBACK.burned && burned <= 100000000)) return FALLBACK;
    const asOf = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'America/Los_Angeles' }).format(new Date());
    return { burned, asOf };
  } catch {
    return FALLBACK;
  }
}
