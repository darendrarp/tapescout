import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { quoteTapeout, snapshotHash, FACTORY, MARKET } from '../src/tapeout.mjs';
import { uint, addr, str, encUint } from '../src/rpc.mjs';
import { halfAdder, fullAdder, adder4, sevenSeg, simulate } from '../src/sim.mjs';

test('ABI decoders handle TapeOut view returns', () => {
  assert.equal(uint('0x' + '0'.repeat(63) + '1'), 1n);
  assert.equal(addr('0x' + '0'.repeat(24) + '571d447f4f24688ec35ccf07f1d6993655f6af15'),
    '0x571d447f4f24688ec35ccf07f1d6993655f6af15');
  const nameHex = '0x' + '0'.repeat(63) + '2' + '0'.repeat(62) + '0e' +
    Buffer.from('OnlyTestXLayer').toString('hex').padEnd(64, '0');
  assert.equal(str(nameHex), 'OnlyTestXLayer');
  assert.equal(encUint(480).length, 64);
  assert.equal(uint('0x1234'), null);
});

test('tape-out quote math uses live parameter shape', () => {
  const q = quoteTapeout({ transistors: 36, mintPrice: '0', tapeoutFee: '1300000000000000' });
  assert.equal(q.total, '1300000000000000');
  const q2 = quoteTapeout({
    transistors: 100, mintPrice: '5', tapeoutFee: '10',
    protocolFee: '1000000', deployFee: '10000000', newProcessor: true,
  });
  assert.equal(q2.transistorCost, '500');
  assert.equal(q2.processorFees, '11000000');
  assert.equal(q2.total, '11000510');
  assert.throws(() => quoteTapeout({ transistors: 0, mintPrice: 0, tapeoutFee: 0 }), RangeError);
});

test('circuit simulations are correct', () => {
  assert.deepEqual(halfAdder(1, 1), { sum: 0, carry: 1 });
  assert.deepEqual(halfAdder(1, 0), { sum: 1, carry: 0 });
  assert.deepEqual(fullAdder(1, 1, 1), { sum: 1, carry: 1 });
  assert.deepEqual(adder4(9, 7), { sum: 0, carry: 1 }); // 16 -> 0 carry 1
  assert.deepEqual(adder4(5, 3), { sum: 8, carry: 0 });
  assert.equal(sevenSeg(8).pattern, '1111111');
  assert.equal(sevenSeg(1).pattern, '0110000');
  assert.throws(() => sevenSeg(10), RangeError);
  assert.equal(simulate('adder-4bit', { a: 15, b: 1 }).output.carry, 1);
  assert.throws(() => simulate('nope', {}), /unknown preset/);
});

test('recorded live catalog fixture is coherent', async () => {
  const cat = JSON.parse(await readFile(new URL('./fixtures/catalog.json', import.meta.url), 'utf8'));
  assert.equal(cat.chainId, 196);
  assert.equal(cat.factory.address, FACTORY);
  assert.equal(cat.market.address, MARKET);
  assert.ok(Number(cat.factory.cpuCount) > 0);
  assert.ok(cat.processors.length > 0);
  assert.ok(cat.processors[0].address.startsWith('0x'));
  // Snapshot hash is stable for the recorded catalog.
  assert.equal(snapshotHash(cat), cat.snapshotHash);
});
