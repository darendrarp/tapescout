# X Layer TapeOut Accelerate — Brief & Rule Verification

Source: official event page https://web3.okx.com/xlayer/build-x-series (read 4 Dec 2026).

## Verified rules
- **Deadline:** 7 Dec 2026, 23:59 UTC = **8 Dec 2026, 06:59 WIB** (marked provisional; event page governs).
- **Prizes:** 100,000 USDT — 1×20,000, 5×10,000, 5×6,000 (11 winners). Prizes are **paid in stages** as winning teams develop/grow with X Layer + TapeOut; schedules/milestones agreed per team (Terms §6). Winners complete identity checks (§3) and provide a self-custodial wallet (§7).
- **Eligibility:** 18+, not a Restricted Person under X Layer ToS. Indonesia is not excluded by the published terms. Individuals and teams welcome.
- **Build requirement:** build within the TapeOut ecosystem — use TapeOut circuits, contracts, or onchain data on X Layer, or run on X Layer DeWEB. Interfaces may run offchain; existing processors/circuits/tools may be used. Circuit projects submit processor contract address + circuit ID; apps/tools provide an access link and explain which TapeOut features they use.
- **Description must cover:** product/service, target users + how to reach them, revenue model, why users pay and keep using it.
- **Judging:** User Value & Commercial Potential; Innovation; Ecosystem Integration (DeWEB, FabX, TapeCode, TapeKit, TapeSend…); Product Readiness & UX; Demo Video (≤3 min recommended).
- **Existing projects:** allowed with substantial new development during the event; only event work is judged.

## Demo Day / remote verdict
The page states: "The hackathon takes place online, with shortlisted teams attending offline Demo Day."
The Terms do **not** make physical attendance a condition of winning or prize payment: judging is by the X Layer + TapeOut teams against the published criteria (including the demo video), and prize payment is tied to eligibility verification + staged milestones, not Demo Day attendance.
**Verdict: proceed.** Residual risk: shortlist Demo Day logistics are not spelled out — the user checklist includes asking the organizer via the official Telegram channel to confirm remote presentation for shortlisted teams outside the host country. If the organizer replies that physical attendance is mandatory for prize eligibility, stop before submitting.

## TapeOut integration surface (verified live, X Layer mainnet 196)
- CPU factory `0x1f09daefa827f02cbb40967cc91b259763760761` — cpuCount 481 at block 77,583,737 (4 Dec 2026); deployFee 10,000,000; protocolFee 1,000,000 (raw units).
- Market `0xd89f358c48a7B632c9845af2a02A32eB90DD75DB` — nextListingId 4, feeBps 100 (1%).
- Processors (ERC-721 circuit registries): name/symbol, nextId (circuits created), tapeoutFee 1.3e15 wei observed, transistors() → transistor token (minted/supplyCap/mintPrice/creator).
- X Layer testnet: chain 1952, RPC https://testrpc.xlayer.tech/terigon, faucet 0.2 OKB/day (web3.okx.com/xlayer/faucet).

## Concept: TapeScout
Live TapeOut circuit catalog + tape-out cost quotes from live protocol parameters + gate-level design simulator (presets with public transistor counts) + catalog snapshot anchoring on X Layer testnet. Users: circuit designers pricing a tape-out, PoD miners comparing processors, circuit NFT buyers checking supply/creator. Revenue: free catalog/calculator; paid alerts + API for designers/miners; marketplace referral.
