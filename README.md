# @dualmint/solana-sdk

TypeScript client for DualMint machine pools on Solana. A pool is a group of income-earning machines split into units; holders are paid the machines' monthly lease income in USDC.

With this package a site can read pools, sell units to its own users, show holdings and let holders claim yield, without sending users anywhere else. The client builds instructions and never signs: the user's own wallet signs every transaction. Every code sample below was run against Solana devnet.

```bash
npm install github:DualMint/solana-sdk#v0.3.0 @solana/web3.js
```

---

## 1. How a pool works

A pool is a group of machines (for example 20 HVAC energy-saving units at a hotel in Hong Kong) split into units. Each unit is a share of the machines' monthly lease payments.

1. **Primary sale.** Units sell at a fixed USDC price. Buyers' USDC is held by the program, not by DualMint, until every unit is sold.
2. **Funded or refunded.** If the pool sells out before its fill deadline, the money is released to buy the machines. If it does not, every buyer can take back exactly what they paid.
3. **Yield.** Once funded, the operator pays monthly. Each payment goes into the pool's yield vault and is split across all units. Holders claim it as USDC, or DualMint pushes it to their wallet.
4. **Trading.** After funding, holders can list units and bid on them through the same program.

Units are Token-2022 tokens whose accounts are frozen at rest. Only the DualMint program moves them. This keeps units out of AMM pools and wrapper tokens. For a partner it has two consequences:

- Units cannot be listed or settled through another marketplace's contract. Trade instructions called from another program fail with `CpiNotAllowed`.
- Instructions sent **directly from the user's wallet** work normally. That is what this README describes.

---

## 2. Addresses

| | Mainnet |
|---|---|
| Program (`dm_market`) | `2JFCqpNb6Ng2Uj2gHQmdHyajSAJd5zRTRkHrgcc6b4C2` |
| Config account | `5xseUjimwaKj2hQeiMSm9knGtwXdXdZD8dprw7XLtBs` |
| Payment mint (USDC) | `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` |
| Pool 1: AirUp Wake Hotel Tranche 1 (20 HVAC units, Hong Kong, 200 units at 44 USDC, no KYC) | `ESUvLT4rQhEvYkMhhazKG4HXCSdrZ9gdv73a6T6ttcfP` |

Pool addresses are derived from the pool number: `client.pda.pool(n)`, or `client.pools()` for all of them. Partners: DualMint tells you which pools are cleared for your site.

---

## 3. SDK

TypeScript types, ES modules, MIT licence. Node 20.10+ or any modern bundler; Next.js works as is. With plain esbuild, mark `fs` and `process` external (`--external:fs --external:process`): the Anchor library underneath mentions them in a helper browsers never call.

The import name is `@dualmint/solana-sdk`. If the package is later also on the npm registry, switching to `npm install @dualmint/solana-sdk` needs no code change.

```ts
import { Connection, PublicKey } from "@solana/web3.js";
import { MarketClient, attributionMemo, readLease } from "@dualmint/solana-sdk";

const PROGRAM_ID = new PublicKey("2JFCqpNb6Ng2Uj2gHQmdHyajSAJd5zRTRkHrgcc6b4C2");
const connection = new Connection(YOUR_RPC_URL, "confirmed");
const client = new MarketClient(connection, PROGRAM_ID);
```

The client never signs or sends. Every write returns a `TransactionInstruction`. You put the instructions in a transaction, the user's wallet signs it, and you send it. The program's interface file (IDL) is included at `@dualmint/solana-sdk/idl.json` if you prefer to build instructions with Anchor yourself.

---

## 4. Reading a pool

```ts
const poolAddress = client.pda.pool(1);   // AirUp Wake Hotel Tranche 1
const pool = await client.pool(poolAddress);        // checks the account belongs to the program
const config = await client.config();
const now = Math.floor(Date.now() / 1000);

const status = MarketClient.saleStatus(pool, now, config);    // "funding" | "funded" | "failed"
const deadline = MarketClient.effectiveDeadline(pool, config, now);  // unix seconds, 0 = none

const unitsTotal = pool.unitsTotal.toNumber();
const unitsLeft = pool.unitsInventory.toNumber();
const kycRequired = pool.kycRequired;

// Sale phases: indexes 0 .. phaseCount - 1. Use the one open now.
const phases = await Promise.all(
  Array.from({ length: pool.phaseCount }, (_, i) => client.phase(poolAddress, i)),
);
const open = phases.find(
  (p) => p && !p.closed && p.startTs.toNumber() <= now && now < p.endTs.toNumber(),
);
// open.price is in USDC base units (6 decimals). open.perWalletCap limits one wallet.
```

**Name, image and lease terms** live in the unit's Metaplex metadata JSON. Read the `uri` from the metadata account, fetch the JSON, and pass it to `readLease`:

```ts
const meta = (await connection.getAccountInfo(client.unitMetadata(pool.unitMint)))!.data;
// Metaplex layout: key(1) update_authority(32) mint(32), then name, symbol, uri
// as borsh strings (u32 length + bytes, zero padded).
let offset = 65;
const readString = () => {
  const length = meta.readUInt32LE(offset);
  offset += 4;
  const value = new TextDecoder().decode(meta.subarray(offset, offset + length)).replace(/\0+$/, "");
  offset += length;
  return value;
};
const name = readString();
readString(); // symbol
const uri = readString();
const json = await (await fetch(uri)).json();   // includes "image"
const lease = readLease(json);                   // null if the pool has no lease terms
```

`readLease` returns:

| Field | Meaning |
|---|---|
| `operator`, `operator_location` | Who runs the machines and where |
| `machines`, `units` | Machines in the pool, units issued |
| `monthly_payment_per_machine` | USDC the operator pays per machine per month |
| `payout_per_claim` | USDC per unit per month, before DualMint's processing fee |
| `term_months` | Length of the lease |
| `first_payment` | When the first payment falls due |

Each pool also carries a signed provenance certificate whose hash is recorded on chain: `client.provenanceHistory(poolAddress)`. Linking to it from your pool page is recommended.

---

## 5. Buying

A first purchase in a pool needs two instructions in one transaction: open the buyer's position, then buy. A wallet that already holds a position skips the first.

```ts
import { Transaction } from "@solana/web3.js";

const buyer = wallet.publicKey;
const hasPosition = (await client.position(poolAddress, buyer)) !== null;

const ixs = [
  ...(hasPosition ? [] : [await client.openPosition({ owner: buyer, pool: poolAddress })]),
  await client.buyPrimary({
    buyer,
    pool: poolAddress,
    phaseIndex: open.index,
    units: 2n,
    maxPrice: BigInt(open.price.toString()),   // refuse if the price is above this
  }),
  attributionMemo("your-tag"),                 // partners only, section 7
];

const tx = new Transaction().add(
  ...MarketClient.withComputeBudget(400_000, PRIORITY_FEE_MICROLAMPORTS, ixs),
);
tx.feePayer = buyer;
tx.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;
const signature = await wallet.sendTransaction(tx, connection);
```

The buyer needs:

1. **USDC** for `units × price` in their standard USDC account.
2. **A little SOL**, roughly 0.005 SOL on a first purchase (position, unit token account and receipt rent, plus the fee). Most of the position rent comes back if the holder later closes it.
3. **A normal wallet.** Wallets controlled by another program (smart wallets, multisig vaults) cannot open a position unless DualMint allow-lists them (`OwnerOffCurve`).
4. **KYC, if the pool requires it** (section 6).

Show the user that their payment is held until the pool sells out, and that they can take it back in full if it misses the deadline. If a pool fails, the refund is one instruction the holder signs: `client.refund({ owner, pool })`.

---

## 6. KYC and eligibility

Some pools require KYC (`pool.kycRequired`). In those pools the program refuses any buyer without an approved, unexpired KYC record that DualMint issues (`KycRequired`, `KycExpired`). Selling and claiming never need KYC.

Pools that do not require KYC (including AirUp Wake Hotel Tranche 1) need nothing further. For pools that do, each partner agrees with DualMint how its users get approved.

**DualMint pools are not offered to persons in the United States.** DualMint's own site blocks them, and partner sites must do the same.

---

## 7. Attribution (partners)

Add one memo instruction to every buy transaction your site builds. It records the sale against your site on chain, and we count these each month for the revenue share. DualMint assigns each partner its tag (lowercase letters, digits and dashes).

The share is set per partner in the partner agreement and in DualMint's partner configuration: a rate, and whether it applies to the sale amount or to DualMint's origination fee on the sale. A purchase counts once its pool is funded. Purchases in a pool that fails to sell out are refunded to the buyer and earn no share.

```ts
attributionMemo("your-tag")   // from @dualmint/solana-sdk; adds the memo "dualmint:ref:your-tag"
```

The memo must be in the same transaction as `buyPrimary`. Purchases without it cannot be attributed.

---

## 8. Showing holdings and yield

```ts
const position = await client.position(poolAddress, owner);   // null if none
const units = position
  ? position.unitsWallet.toNumber() + position.unitsListed.toNumber()
  : 0;
const claimable = await client.claimable(poolAddress, owner);  // USDC base units, bigint
```

**Claiming.** One instruction signed by the holder. The holder needs a little SOL for the fee:

```ts
const ix = await client.claim({ owner, pool: poolAddress });
```

USDC goes to the holder's own USDC account. Holders do not have to claim on your site: DualMint also pushes payouts to holders, and a claim on any site pays the same wallet. Units listed for sale keep earning until they sell.

Units are standard Metaplex-described tokens, so wallets such as Phantom display them. If your portfolio page reads Token-2022 balances, they will appear there too.

---

## 9. Secondary trading (optional, after a pool is funded)

The SDK also builds listings, bids, fills and cancellations: `placeListing`, `placeBid`, `fillListing`, `fillBid`, `cancelListing`, `cancelBid`. Rules: orders last at most 30 days, a 1% fee is taken from the seller on each fill, and KYC pools require KYC from whoever receives units. We suggest starting with primary sales and claims, then adding trading.

---

## 10. Testing on devnet

The same program runs on Solana devnet at the same address. Partners get a devnet pool and test USDC from DualMint. Please run a full cycle on devnet (open position, buy, see the units in a wallet, claim a test payout) before going live.

---

## 11. Common errors

| Error | Meaning |
|---|---|
| `CpiNotAllowed` | The trade instruction was called from another program. Send it directly from the user's wallet. |
| `KycRequired` / `KycExpired` | The pool needs KYC and this wallet has none or it lapsed. |
| `OwnerOffCurve` | The wallet is controlled by a program. Use a normal wallet. |
| `PhaseNotActive` | No sale phase is open right now. |
| `WalletCapExceeded` / `PhaseCapExceeded` | Over the per-wallet or per-phase limit. |
| `PriceTooHigh` | The phase price is above the `maxPrice` you passed. Re-read the phase. |
| `FillDeadlinePassed` | The sale has ended. If units are unsold, buyers can refund. |
| `ProceedsRecipientNotAccepted` | The pool is not open for sale yet. |
| `Paused` | DualMint has paused that action. Claims, cancels and refunds are never paused. |

---

## Partners and licence

Selling DualMint pools on your site? Contact DualMint through [dualmint.com](https://dualmint.com) for a partner tag, the revenue share terms and devnet access.

MIT licence, see [LICENSE](LICENSE).
