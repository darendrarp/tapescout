# Submission Draft — TapeScout (X Layer TapeOut Accelerate)

## Project name
TapeScout

## One-liner
TapeScout is a live circuit scout for TapeOut on X Layer: browse every registered processor and its circuits, price a tape-out from live protocol parameters, simulate your design gate-by-gate, and anchor a verifiable catalog snapshot on-chain.

## Problem
TapeOut turns digital logic into on-chain assets (NAND/LATCH → circuits → processors, Proof-of-Design mining), but the data a builder needs is scattered across contracts: Which processors exist? How many circuits has each produced? What does it cost to tape out a 36-transistor design today? Is the transistor supply for a processor already exhausted? Designers and buyers currently read raw contracts or trust stale screenshots.

## Product
- **Live catalog** of the TapeOut CPU factory and market on X Layer mainnet (chain 196): processor count, per-processor circuit count, tape-out fee, transistor token supply/minted/mint price/creator, market listings and fee — all read at a pinned block.
- **Tape-out cost quotes**: total = transistors × mintPrice + tapeoutFee (+ deploy/protocol fees for a new processor), computed from live on-chain parameters, never hardcoded.
- **Design simulator**: gate-level (NAND-based) simulation of public design presets — half adder (5T), full adder (9T), 4-bit adder (36T), seven-segment decoder (100T) — so users verify behavior before paying to manufacture.
- **Snapshot anchoring**: every catalog view carries a SHA-256 snapshot hash anchored via our SnapshotAnchor contract on X Layer, so a quote or listing decision can be verified against the exact chain state it was made from.

## Target users & reach
Circuit designers pricing a tape-out; PoD miners comparing processors; circuit NFT buyers checking supply and creator before purchase. Reach: TapeOut community channels, X Layer builder community, and SEO on "TapeOut circuit cost / processor" queries; the catalog is free and wallet-less, which lowers the first-use barrier to zero.

## Revenue model
Free catalog, quotes and simulator. Paid tier: watchlist alerts (new processors, supply exhaustion, fee changes), API access for bots/agents, and marketplace referral fees on circuit purchases initiated from TapeScout. Users pay because a wrong tape-out burns real manufacturing cost, while a verified quote costs almost nothing.

## TapeOut / X Layer usage
- Reads TapeOut factory `0x1f09daefa827f02cbb40967cc91b259763760761` and market `0xd89f358c48a7B632c9845af2a02A32eB90DD75DB` on X Layer mainnet, plus per-processor ERC-721 circuit registries (e.g. processor #0 `0x839bdd6fa7a66416a609a735e11de5411b98574e`) and their transistor tokens.
- Own contract: SnapshotAnchor on X Layer testnet (1952) at `0xdfd1ba6dd1d9e20f5ea5fbe1ca5c34d07a052e55` (deploy tx `0x5c03951fc8f3cef998c7766f686aa88277d41facf2bd2d577f74e1d52e66f037`, block 47910953). First anchor: snapshot `0x48b45ee3ae84bf941b2bb351e48fbf06b30aacaa9775bd5cd905a6868cbe74da` of X Layer mainnet block 77600029 (481 processors), anchor tx `0xcb8f7b80c7d2660fd12b2a97a87ea3eaa86bc429ab6fbf130ced3c80e15fadac` (block 47910973); `verify()` returns found=true for that hash.
- Access link: https://darendrarp.github.io/tapescout/ (static browser-side demo — reads X Layer mainnet + testnet RPCs directly, no wallet needed). Repository: https://github.com/darendrarp/tapescout

## Demo video
https://youtu.be/wxArHohuTJU (2:31, uploaded 4 Dec 2026)

## Demo video script (≤3 min)
0:00 Problem: pricing a tape-out today means reading raw contracts. 0:20 Live catalog at a pinned block (481 processors). 0:50 Quote a 4-bit adder (36T) from live parameters. 1:20 Simulate 9+7 in the gate-level simulator. 1:50 Snapshot hash + on-chain anchor verification. 2:20 Users, revenue model, roadmap (alerts API, DeWEB hosting).
