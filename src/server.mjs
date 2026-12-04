// TapeScout server: live TapeOut catalog + tape-out cost quotes + circuit simulator.
// TAPE_MOCK=1 serves the recorded fixture (tests/fixtures/catalog.json) for offline demos.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { buildCatalog, quoteTapeout } from './tapeout.mjs';
import { PRESETS, simulate } from './sim.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MOCK = process.env.TAPE_MOCK === '1';
let cache = { at: 0, data: null };

async function catalog() {
  if (MOCK) return JSON.parse(await readFile(join(root, 'tests/fixtures/catalog.json'), 'utf8'));
  if (Date.now() - cache.at < 30_000 && cache.data) return cache.data;
  const data = await buildCatalog();
  cache = { at: Date.now(), data };
  return data;
}

const json = (res, code, obj) => {
  res.writeHead(code, { 'content-type': 'application/json' });
  res.end(JSON.stringify(obj));
};

export function handle(req, res) {
  const url = new URL(req.url, 'http://localhost');
  (async () => {
    try {
      if (url.pathname === '/api/catalog') return json(res, 200, await catalog());
      if (url.pathname === '/api/presets') {
        return json(res, 200, PRESETS.map(({ run, ...p }) => p));
      }
      if (url.pathname === '/api/simulate') {
        const inputs = {};
        for (const k of ['a', 'b', 'cin', 'digit']) {
          if (url.searchParams.has(k)) inputs[k] = Number(url.searchParams.get(k));
        }
        return json(res, 200, simulate(url.searchParams.get('preset') || '', inputs));
      }
      if (url.pathname === '/api/quote') {
        const cat = await catalog();
        const idx = Number(url.searchParams.get('processor') || 0);
        const proc = cat.processors.find((p) => p.index === idx) || cat.processors[0];
        if (!proc?.transistor) return json(res, 404, { error: 'processor not in sample' });
        const q = quoteTapeout({
          transistors: url.searchParams.get('transistors') || 36,
          mintPrice: proc.transistor.mintPrice, tapeoutFee: proc.tapeoutFee,
          protocolFee: cat.factory.protocolFee, deployFee: cat.factory.deployFee,
          newProcessor: url.searchParams.get('newProcessor') === '1',
        });
        return json(res, 200, { processor: proc.index, block: cat.block, quote: q });
      }
      if (url.pathname === '/' || url.pathname === '/index.html') {
        const html = await readFile(join(root, 'public/index.html'), 'utf8');
        res.writeHead(200, { 'content-type': 'text/html' });
        return res.end(html);
      }
      return json(res, 404, { error: 'not found' });
    } catch (e) {
      return json(res, 500, { error: String(e.message || e) });
    }
  })();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT || 8890);
  createServer(handle).listen(port, () => console.log(`TapeScout on http://localhost:${port} mock=${MOCK}`));
}
