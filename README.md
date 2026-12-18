# @dualmint/solana-sdk

TypeScript client for DualMint machine pools on Solana. A pool is a group of income-earning machines split into units; holders are paid the machines' monthly lease income in USDC.

With this package a site can read pools, sell units to its users, show holdings and let holders claim yield. The client builds instructions and never signs: the user's own wallet signs every transaction.

```bash
npm install @dualmint/solana-sdk @solana/web3.js
```

| | Mainnet |
|---|---|
| Program | `2JFCqpNb6Ng2Uj2gHQmdHyajSAJd5zRTRkHrgcc6b4C2` |
| Payment mint (USDC) | `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` |

## Quick start

```ts
import { Connection, PublicKey, Transaction } from "@solana/web3.js";
import { MarketClient, attributionMemo } from "@dualmint/solana-sdk";

const client = new MarketClient(
  new Connection(RPC_URL, "confirmed"),
  new PublicKey("2JFCqpNb6Ng2Uj2gHQmdHyajSAJd5zRTRkHrgcc6b4C2"),
);

// Read a pool and its open sale phase
const poolAddress = client.pda.pool(1);
const pool = await client.pool(poolAddress);
const config = await client.config();
const now = Math.floor(Date.now() / 1000);
const status = MarketClient.saleStatus(pool, now, config); // "funding" | "funded" | "failed"
const phases = await Promise.all(
  Array.from({ length: pool.phaseCount }, (_, i) => client.phase(poolAddress, i)),
);
const open = phases.find((p) => p && !p.closed && p.startTs.toNumber() <= now && now < p.endTs.toNumber());

// Buy: open a position on the first purchase, then buy
const buyer = wallet.publicKey;
const ixs = [
  ...((await client.position(poolAddress, buyer)) ? [] : [await client.openPosition({ owner: buyer, pool: poolAddress })]),
  await client.buyPrimary({ buyer, pool: poolAddress, phaseIndex: open!.index, units: 1n, maxPrice: BigInt(open!.price.toString()) }),
  attributionMemo("your-partner-tag"), // partners only: credits the sale to your site
];
const tx = new Transaction().add(...MarketClient.withComputeBudget(400_000, 1_000, ixs));

// Holdings and yield
const claimable = await client.claimable(poolAddress, buyer); // USDC base units
const claimIx = await client.claim({ owner: buyer, pool: poolAddress });
```

## Bundlers

Works in Node 20.10+ and in Next.js, which this package's own site uses. The Anchor library it depends on mentions Node's `fs` and `process` in a helper browsers never call; with plain esbuild, mark them external (`--external:fs --external:process`).

## Rules the program enforces

1. Units move only through the DualMint program, and trade instructions must be sent directly from a wallet (`CpiNotAllowed` if another program calls them).
2. Buyers' USDC is held until the pool sells out. If it misses its fill deadline, each buyer gets back exactly what they paid with `client.refund`.
3. Some pools require KYC (`pool.kycRequired`); in those, buyers need an approval issued by DualMint.
4. Wallets controlled by another program cannot hold units unless DualMint allow-lists them.

DualMint pools are not offered to persons in the United States.

## Partners

Selling DualMint pools on your site and want a revenue share? Contact DualMint for a partner tag and the full integration guide.
