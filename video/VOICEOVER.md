# TapeScout demo video — voiceover script (English, ≤3 min)

Scene timings follow SUBMISSION-DRAFT.md. Numbers verified live on X Layer mainnet
(block 77,601,350 at script lock): 481 processors; Xehemoth mint price
10,000,000,000,000,000 wei; tape-out fee 1,300,000,000,000,000 wei;
36-transistor quote total 361,300,000,000,000,000 wei = 0.3613 OKB.

## Scene 1 — Problem (0:00)
"TapeOut turns digital logic into on-chain assets on X Layer — circuits,
processors, Proof-of-Design mining. But pricing a tape-out today means reading
raw contracts. Which processors exist? What does a 36-transistor design cost
right now? Is the transistor supply already exhausted? TapeScout answers all
of that, live."

## Scene 2 — Live catalog (0:20)
"This is the live catalog. TapeScout reads the TapeOut factory and market on
X Layer mainnet at one pinned block: 481 processors registered, market
listings, fees — and a per-processor table with circuit counts, tape-out fees,
transistor supply and creators. No wallet, no stale screenshots — every number
comes from the chain when the page loads."

## Scene 3 — Quote (0:50)
"Now the quote. Pick a processor and a design — here, a 4-bit adder with 36
transistors on Xehemoth. The price is computed from live contract parameters:
36 times the mint price, plus the tape-out fee — 0.3613 OKB in total. And
TapeScout checks supply too: only 183 of 100,000 transistors minted here, so
this tape-out is actually possible. On an exhausted processor, it warns you
before you burn real manufacturing cost."

## Scene 4 — Simulator (1:20)
"Before paying to manufacture, verify the design. TapeScout simulates real
NAND gate-level logic. Nine plus seven on the 4-bit adder: sum zero, carry
one — sixteen, exactly as the hardware would behave. Half adders, full
adders, seven-segment decoders — every preset runs through the same gates
TapeOut will build."

## Scene 5 — Anchor verification (1:50)
"Finally, proof. Every catalog view is hashed with SHA-256, and that hash is
anchored on X Layer through our SnapshotAnchor contract. This panel calls
verify on-chain, live: found — true; source block 77,600,029; 481 processors.
So any quote or listing decision can be checked against the exact chain state
it was made from. Trust the chain, not the server."

## Scene 6 — Users, revenue, roadmap (2:20)
"TapeScout serves circuit designers pricing tape-outs, Proof-of-Design miners
comparing processors, and circuit buyers checking supply before purchase. The
catalog, quotes and simulator are free. Revenue comes from watchlist alerts,
an API for bots and agents, and marketplace referrals. Next on the roadmap:
alerts, the agent API, and hosting on X Layer DeWEB. TapeScout — price it,
simulate it, prove it."
