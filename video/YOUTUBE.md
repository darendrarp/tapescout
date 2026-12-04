Title:
TapeScout — Live TapeOut Circuit Scout on X Layer | TapeOut Accelerate Demo

Description:
TapeScout is a live circuit scout for TapeOut on X Layer: browse every registered processor and its circuits, price a tape-out from live protocol parameters, simulate your design gate-by-gate, and anchor a verifiable catalog snapshot on-chain.

In this demo:
0:00 The problem — pricing a tape-out means reading raw contracts
0:24 Live catalog — 481 TapeOut processors read at one pinned X Layer mainnet block
0:46 Tape-out quote — a 36-transistor 4-bit adder priced from live parameters (0.3613 OKB on Xehemoth)
1:17 Gate-level simulator — 9 + 7 on the 4-bit adder, simulated through real NAND logic
1:37 Snapshot anchor verification — verify() called live on our SnapshotAnchor contract (X Layer testnet)
2:04 Users, revenue model, roadmap

Try it live (no wallet needed): https://darendrarp.github.io/tapescout/
Source code: https://github.com/darendrarp/tapescout

On-chain proof:
- SnapshotAnchor (X Layer testnet, chain 1952): 0xdfd1ba6dd1d9e20f5ea5fbe1ca5c34d07a052e55
- Deploy tx: https://www.oklink.com/xlayer-test/tx/0x5c03951fc8f3cef998c7766f686aa88277d41facf2bd2d577f74e1d52e66f037
- Anchor tx: https://www.oklink.com/xlayer-test/tx/0xcb8f7b80c7d2660fd12b2a97a87ea3eaa86bc429ab6fbf130ced3c80e15fadac
- Anchored snapshot: 0x48b45ee3ae84bf941b2bb351e48fbf06b30aacaa9775bd5cd905a6868cbe74da (X Layer mainnet block 77,600,029, 481 processors)
- TapeOut factory (mainnet): 0x1f09daefa827f02cbb40967cc91b259763760761
- TapeOut market (mainnet): 0xd89f358c48a7B632c9845af2a02A32eB90DD75DB

Built for the X Layer TapeOut Accelerate hackathon. Price it, simulate it, prove it.

Tags:
X Layer, TapeOut, OKX, hackathon, onchain, circuit design, web3, TapeScout

Visibility: Public (or Unlisted — either is viewable by judges; Public recommended).
