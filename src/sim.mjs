// Circuit presets + logic simulation.
// Transistor counts follow TapeOut's public design units (half adder 5,
// full adder 9, 4-bit adder 36, seven-segment decoder 100) as reported in
// public TapeOut coverage; the simulations below are real gate-level logic,
// so users can verify behavior before paying to tape a design out.
const nand = (a, b) => (a & b) ^ 1;

export function halfAdder(a, b) {
  // sum = a XOR b (3 NAND), carry = a AND b (2 NAND) -> 5 transistors
  const t = nand(a, b);
  const sum = nand(nand(a, t), nand(b, t));
  const carry = nand(t, t);
  return { sum, carry };
}

export function fullAdder(a, b, cin) {
  const h1 = halfAdder(a, b);
  const h2 = halfAdder(h1.sum, cin);
  return { sum: h2.sum, carry: h1.carry | h2.carry };
}

export function adder4(a, b, cin = 0) {
  let carry = cin, out = 0;
  for (let i = 0; i < 4; i++) {
    const r = fullAdder((a >> i) & 1, (b >> i) & 1, carry);
    out |= r.sum << i; carry = r.carry;
  }
  return { sum: out, carry };
}

const SEG = { // segments a..g for digits 0-9
  0: [1,1,1,1,1,1,0], 1: [0,1,1,0,0,0,0], 2: [1,1,0,1,1,0,1], 3: [1,1,1,1,0,0,1],
  4: [0,1,1,0,0,1,1], 5: [1,0,1,1,0,1,1], 6: [1,0,1,1,1,1,1], 7: [1,1,1,0,0,0,0],
  8: [1,1,1,1,1,1,1], 9: [1,1,1,1,0,1,1],
};
export function sevenSeg(digit) {
  const d = Number(digit);
  if (!Number.isInteger(d) || d < 0 || d > 9) throw new RangeError('digit must be 0-9');
  return { digit: d, segments: SEG[d], pattern: SEG[d].join('') };
}

export const PRESETS = [
  { id: 'half-adder', name: 'Half Adder', transistors: 5, inputs: ['a', 'b'],
    run: ({ a, b }) => halfAdder(a & 1, b & 1) },
  { id: 'full-adder', name: 'Full Adder', transistors: 9, inputs: ['a', 'b', 'cin'],
    run: ({ a, b, cin }) => fullAdder(a & 1, b & 1, cin & 1) },
  { id: 'adder-4bit', name: '4-Bit Adder', transistors: 36, inputs: ['a', 'b'],
    run: ({ a, b }) => adder4(a & 15, b & 15) },
  { id: 'seven-seg', name: 'Seven-Segment Decoder', transistors: 100, inputs: ['digit'],
    run: ({ digit }) => sevenSeg(digit) },
];

export function simulate(presetId, inputs = {}) {
  const p = PRESETS.find((x) => x.id === presetId);
  if (!p) throw new Error(`unknown preset: ${presetId}`);
  return { preset: p.id, name: p.name, transistors: p.transistors, inputs, output: p.run(inputs) };
}
