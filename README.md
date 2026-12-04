# TapeScout

**Live TapeOut circuit scout on X Layer** — browse registered processors and their circuits, price a tape-out from live protocol parameters, simulate designs gate-by-gate, and anchor verifiable catalog snapshots on-chain.

Built for **X Layer TapeOut Accelerate** (100,000 USDT, deadline 7 Dec 2026 23:59 UTC).

## Why
TapeOut turns digital logic into on-chain assets (NAND/LATCH → circuits → processors, Proof-of-Design mining), but builders must read raw contracts to answer basic questions: Which processors exist? What does a 36-transistor tape-out cost today? Is a processor's transistor supply exhausted? TapeScout answers from live chain state at a pinned block — no wallet, no hardcoded numbers.

## Features
- **Live catalog** — TapeOut CPU factory + market on X Layer mainnet (196): processor count, per-processor circuit counts, tape-out fees, transistor supply/minted/mint price/creator, market listings + fee.
- **Tape-out quotes** — `total = transistors × mintPrice + tapeoutFee` (+ deploy/protocol fees for a new processor), from live parameters.
- **Gate-level simulator** — NAND-based half/full/4-bit adders and a seven-segment decoder with public TapeOut transistor counts (5/9/36/100).
- **Snapshot anchoring** — SHA-256 catalog snapshot hashes anchored via `SnapshotAnchor` on X Layer testnet (1952), so any quote can be verified against the exact chain state behind it.

## Contracts read (X Layer mainnet)
- Factory: `0x1f09daefa827f02cbb40967cc91b259763760761`
- Market: `0xd89f358c48a7B632c9845af2a02A32eB90DD75DB`
- Processors: ERC-721 circuit registries via `cpuAt(i)` (e.g. #0 `0x839bdd6fa7a66416a609a735e11de5411b98574e`)

## Run
```bash
node src/server.mjs            # live mode (X Layer mainnet RPC)
TAPE_MOCK=1 node src/server.mjs  # offline demo from recorded live fixture
node --test tests/             # unit tests
forge test --contracts contracts
```
Open http://localhost:8890 — API: `/api/catalog`, `/api/quote?transistors=36&processor=0`, `/api/simulate?preset=adder-4bit&a=9&b=7`, `/api/presets`.

## Deploy the anchor (testnet)
```bash
# claim 0.2 OKB from the X Layer testnet faucet first (chain 1952)
TAPE_DEPLOYER_KEY=0x<testnet-only-key> node scripts/deploy-anchor.mjs <snapshotHash> <sourceBlock>
```
The key is read from the environment at runtime and never stored. `contracts/SnapshotAnchor.json` carries the compiled ABI + bytecode (solc via Foundry).

## Users & business model
Circuit designers pricing tape-outs, PoD miners comparing processors, circuit NFT buyers verifying supply/creator. Free catalog/quotes/simulator; paid watchlist alerts + API for designers and agents; marketplace referral fees. A wrong tape-out burns real manufacturing cost — a verified quote costs almost nothing.

## License
MIT
