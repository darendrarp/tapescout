// TapeOut on X Layer mainnet (chain 196) — public contract reads.
// Addresses observed on-chain and cross-checked against public integrations:
// factory + market are the TapeOut CPU factory / market on X Layer.
import { createHash } from 'node:crypto';
import { ethCallSafe, ethCallBatch, blockNumber, uint, addr, str, encUint } from './rpc.mjs';

export const FACTORY = '0x1f09daefa827f02cbb40967cc91b259763760761';
export const MARKET = '0xd89f358c48a7B632c9845af2a02A32eB90DD75DB';

export const SEL = {
  cpuCount: '0xa94da8a7', cpuAt: '0x4bc7cbbd', deployFee: '0xeb2a5d2c',
  protocolFee: '0xb0e21e8a', isSealed: '0x631f9852', owner: '0x8da5cb5b',
  name: '0x06fdde03', symbol: '0x95d89b41', ownerOf: '0x6352211e',
  nextId: '0x61b8ce8c', tapeoutFee: '0xadfb2b69', transistors: '0x6fbd1719',
  minted: '0x4f02c420', supplyCap: '0x8f770ad0', mintPrice: '0x6817c76c',
  creator: '0x02d05d3f', nextListingId: '0xaaccf1ec', feeBps: '0x24a9d853',
};

const s = (v) => (v === null || v === undefined ? null : v.toString());

export async function readFactory(block = 'latest') {
  const [cpuCount, deployFee, protocolFee, isSealed, owner] = await ethCallBatch([
    [FACTORY, SEL.cpuCount], [FACTORY, SEL.deployFee], [FACTORY, SEL.protocolFee],
    [FACTORY, SEL.isSealed], [FACTORY, SEL.owner],
  ], block);
  return {
    address: FACTORY, cpuCount: s(uint(cpuCount)), deployFee: s(uint(deployFee)),
    protocolFee: s(uint(protocolFee)), isSealed: uint(isSealed) === 1n, owner: addr(owner),
  };
}

export async function readMarket(block = 'latest') {
  const [nextListingId, feeBps, isSealed] = await ethCallBatch([
    [MARKET, SEL.nextListingId], [MARKET, SEL.feeBps], [MARKET, SEL.isSealed],
  ], block);
  return {
    address: MARKET, nextListingId: s(uint(nextListingId)),
    feeBps: s(uint(feeBps)), isSealed: uint(isSealed) === 1n,
  };
}

export async function readProcessor(index, block = 'latest') {
  const raw = await ethCallSafe(FACTORY, SEL.cpuAt + encUint(index), block);
  const address = addr(raw);
  if (!address) return { index, address: null };
  const [name, symbol, nextId, tapeoutFee, tokRaw] = await ethCallBatch([
    [address, SEL.name], [address, SEL.symbol], [address, SEL.nextId],
    [address, SEL.tapeoutFee], [address, SEL.transistors],
  ], block);
  const token = addr(tokRaw);
  let transistor = null;
  if (token) {
    const [minted, supplyCap, mintPrice, creator] = await ethCallBatch([
      [token, SEL.minted], [token, SEL.supplyCap], [token, SEL.mintPrice], [token, SEL.creator],
    ], block);
    transistor = {
      address: token, minted: s(uint(minted)), supplyCap: s(uint(supplyCap)),
      mintPrice: s(uint(mintPrice)), creator: addr(creator),
    };
  }
  return {
    index, address, name: str(name), symbol: str(symbol),
    circuits: s(uint(nextId)), tapeoutFee: s(uint(tapeoutFee)), transistor,
  };
}

// Tape-out cost model, from live protocol parameters:
//   total = transistors * mintPrice + tapeoutFee (+ protocolFee when deploying a new processor)
// All values are raw on-chain integers; the UI labels units explicitly and never
// invents a fiat conversion.
export function quoteTapeout({ transistors, mintPrice, tapeoutFee, protocolFee = 0n, deployFee = 0n, newProcessor = false }) {
  const t = BigInt(transistors), mp = BigInt(mintPrice), tf = BigInt(tapeoutFee);
  if (t <= 0n) throw new RangeError('transistors must be positive');
  const transistorCost = t * mp;
  const total = transistorCost + tf + (newProcessor ? BigInt(protocolFee) + BigInt(deployFee) : 0n);
  return {
    transistors: t.toString(), transistorCost: transistorCost.toString(),
    tapeoutFee: tf.toString(),
    processorFees: newProcessor ? (BigInt(protocolFee) + BigInt(deployFee)).toString() : '0',
    total: total.toString(),
  };
}

export async function buildCatalog({ sample = 12 } = {}) {
  const block = await blockNumber();
  const blockTag = '0x' + block.toString(16);
  const [factory, market] = await Promise.all([readFactory(blockTag), readMarket(blockTag)]);
  const count = Number(factory.cpuCount ?? 0);
  // Evenly spaced sample across the registry so the catalog covers old + new processors.
  const idx = new Set([0, 1, 2, count - 1]);
  for (let i = 0; i < sample && count > 0; i++) idx.add(Math.floor((i * count) / sample));
  const wanted = [...idx].filter((n) => n >= 0 && n < count).sort((a, b) => a - b);
  const processors = [];
  for (let i = 0; i < wanted.length; i += 5) {
    processors.push(...await Promise.all(wanted.slice(i, i + 5).map((n) => readProcessor(n, blockTag))));
  }
  const catalog = {
    chainId: 196, block: block.toString(), factory, market, processors,
    sampledProcessors: processors.length, totalProcessors: count,
  };
  catalog.snapshotHash = snapshotHash(catalog);
  return catalog;
}

export function snapshotHash(catalog) {
  const { snapshotHash: _drop, ...rest } = catalog;
  const canonical = JSON.stringify(rest, Object.keys(rest).sort());
  return '0x' + createHash('sha256').update(canonical).digest('hex');
}
