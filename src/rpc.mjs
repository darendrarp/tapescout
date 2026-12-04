// Minimal JSON-RPC client for X Layer (chain 196 mainnet reads, 1952 testnet anchor).
// Zero dependencies: Node >= 18 global fetch.
export const RPC_URLS = ['https://rpc.xlayer.tech', 'https://xlayerrpc.okx.com'];
export const TESTNET_RPC = 'https://testrpc.xlayer.tech/terigon';

let seq = 0;
export async function rpc(method, params, urls = RPC_URLS) {
  let lastErr;
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'user-agent': 'curl/8.5.0' },
        body: JSON.stringify({ jsonrpc: '2.0', id: ++seq, method, params }),
      });
      const j = await res.json();
      if (j.error) throw new Error(j.error.message || JSON.stringify(j.error));
      return j.result;
    } catch (e) { lastErr = e; }
  }
  throw lastErr;
}

export const ethCall = (to, data, block = 'latest') =>
  rpc('eth_call', [{ to, data }, block]);

// Batched eth_call: one HTTP round trip for many reads (RPC latency dominates otherwise).
export async function ethCallBatch(calls, block = 'latest', urls = RPC_URLS) {
  const payload = calls.map(([to, data], i) => ({
    jsonrpc: '2.0', id: i, method: 'eth_call', params: [{ to, data }, block],
  }));
  let lastErr;
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'user-agent': 'curl/8.5.0' },
        body: JSON.stringify(payload),
      });
      const arr = await res.json();
      if (!Array.isArray(arr)) throw new Error('batch not supported');
      const out = new Array(calls.length).fill(null);
      for (const r of arr) if (!r.error) out[r.id] = r.result;
      return out;
    } catch (e) { lastErr = e; }
  }
  throw lastErr;
}

export async function ethCallSafe(to, data, block = 'latest') {
  try { return await ethCall(to, data, block); } catch { return null; }
}

export const blockNumber = async () => BigInt(await rpc('eth_blockNumber', []));

// --- ABI helpers (single-word + string returns only; enough for TapeOut views) ---
export function word(hex) {
  if (typeof hex !== 'string' || !/^0x[0-9a-f]*$/i.test(hex) || hex.length < 66) return null;
  return hex.slice(2, 66).toLowerCase();
}
export function uint(hex) { const w = word(hex); return w === null ? null : BigInt('0x' + w); }
export function addr(hex) { const w = word(hex); return w === null ? null : '0x' + w.slice(-40); }
export function str(hex) {
  if (typeof hex !== 'string' || hex.length < 130) return null;
  const body = hex.slice(2);
  const len = Number(BigInt('0x' + body.slice(64, 128)));
  if (!Number.isFinite(len) || len < 0 || len > 10000) return null;
  const bytes = body.slice(128, 128 + len * 2);
  return Buffer.from(bytes, 'hex').toString('utf8');
}
export const encUint = (n) => BigInt(n).toString(16).padStart(64, '0');
