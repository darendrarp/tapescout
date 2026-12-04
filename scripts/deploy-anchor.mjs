// Deploy SnapshotAnchor to X Layer testnet (1952) and anchor a catalog snapshot.
// Run by the wallet owner only. The private key is read from env TAPE_DEPLOYER_KEY
// at runtime and is never written to disk or logs. Requires: npm i viem (dev only),
// or use the manual Remix path in CHECKLIST-USER.md.
// Usage:
//   TAPE_DEPLOYER_KEY=0x... node scripts/deploy-anchor.mjs [snapshotHash] [sourceBlock]
import { readFile } from 'node:fs/promises';

const key = process.env.TAPE_DEPLOYER_KEY;
if (!key) { console.error('Set TAPE_DEPLOYER_KEY (testnet-only key) and re-run.'); process.exit(1); }

const { createWalletClient, createPublicClient, http } = await import('viem');
const { privateKeyToAccount } = await import('viem/accounts');

const xLayerTestnet = {
  id: 1952, name: 'X Layer Testnet',
  nativeCurrency: { name: 'OKB', symbol: 'OKB', decimals: 18 },
  rpcUrls: { default: { http: ['https://testrpc.xlayer.tech/terigon'] } },
};
const account = privateKeyToAccount(key);
const wallet = createWalletClient({ account, chain: xLayerTestnet, transport: http() });
const pub = createPublicClient({ chain: xLayerTestnet, transport: http() });

const artifact = JSON.parse(await readFile(new URL('../contracts/SnapshotAnchor.json', import.meta.url), 'utf8'));
const hash = await wallet.deployContract({ abi: artifact.abi, bytecode: artifact.bytecode });
const receipt = await pub.waitForTransactionReceipt({ hash });
console.log('SnapshotAnchor deployed:', receipt.contractAddress, 'tx:', hash);

const [snapshotHash, sourceBlock] = process.argv.slice(2);
if (snapshotHash && sourceBlock) {
  const tx = await wallet.writeContract({
    address: receipt.contractAddress, abi: artifact.abi, functionName: 'anchor',
    args: [snapshotHash, BigInt(sourceBlock)],
  });
  await pub.waitForTransactionReceipt({ hash: tx });
  console.log('Anchored snapshot', snapshotHash, 'at source block', sourceBlock, 'tx:', tx);
}
