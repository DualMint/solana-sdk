/**
 * The client's core: connection, PDAs, account reads and helpers. The
 * transaction builders live in the sibling modules, one per area, and are
 * mixed into `MarketClient` (../client.ts).
 */
import { AnchorProvider, Program } from "@anchor-lang/core";
import { TOKEN_2022_PROGRAM_ID, getAssociatedTokenAddressSync } from "@solana/spl-token";
import { ComputeBudgetProgram, PublicKey } from "@solana/web3.js";
import idlJson from "../idl/dm_market.json" with { type: "json" };
import { pdas } from "../pda.js";
import { SIDE_BYTE, ORDER_POOL_OFFSET, ORDER_SIDE_OFFSET, ORDER_MAKER_OFFSET, readOnlyWallet } from "./shared.js";
/**
 * The client's core: connection, PDAs, account reads and helpers. The
 * transaction builders live in the sibling modules, one per area, and are
 * mixed into `MarketClient` (../client.ts).
 */
export class ClientCore {
    connection;
    program;
    programId;
    pda;
    /** Read from the IDL, so the Metaplex program id is not typed anywhere in this codebase. */
    tokenMetadataProgram;
    constructor(connection, programId) {
        this.connection = connection;
        const idl = idlJson;
        if (idl.address !== programId.toBase58()) {
            throw new Error(`Program id ${programId.toBase58()} does not match the IDL this SDK was built from (${idl.address}). ` +
                "Rebuild the program and run `pnpm idl:sync`.");
        }
        const provider = new AnchorProvider(connection, readOnlyWallet(programId), { commitment: "confirmed" });
        this.program = new Program(idl, provider);
        this.programId = programId;
        this.pda = pdas(programId);
        const createPool = idl.instructions.find((ix) => ix.name === "create_pool");
        const metaplex = createPool?.accounts.find((a) => "name" in a && a.name === "token_metadata_program");
        if (!metaplex?.address)
            throw new Error("IDL is missing the token metadata program address");
        this.tokenMetadataProgram = new PublicKey(metaplex.address);
    }
    /** The Metaplex metadata account for a unit mint. */
    unitMetadata(unitMint) {
        return PublicKey.findProgramAddressSync([new TextEncoder().encode("metadata"), this.tokenMetadataProgram.toBytes(), unitMint.toBytes()], this.tokenMetadataProgram)[0];
    }
    unitAccount(pool, owner) {
        return getAssociatedTokenAddressSync(this.pda.unitMint(pool), owner, true, TOKEN_2022_PROGRAM_ID);
    }
    /** The token program that owns a payment mint (USDC is legacy SPL Token). */
    async paymentTokenProgram(paymentMint) {
        const info = await this.connection.getAccountInfo(paymentMint);
        if (!info)
            throw new Error(`Payment mint ${paymentMint.toBase58()} not found`);
        return info.owner;
    }
    async paymentAccount(paymentMint, owner) {
        return getAssociatedTokenAddressSync(paymentMint, owner, true, await this.paymentTokenProgram(paymentMint));
    }
    /** Prepends a compute-unit limit. Most instructions here need more than the 200k default. */
    static withComputeLimit(units, instructions) {
        return [ComputeBudgetProgram.setComputeUnitLimit({ units }), ...instructions];
    }
    /**
     * Prepends a compute-unit limit and a priority fee (micro-lamports per
     * compute unit). Setting the fee ourselves also stops wallets such as
     * Phantom from inserting their own, which would change the transaction
     * after the sponsor policy was designed around it.
     */
    static withComputeBudget(units, microLamports, instructions) {
        return [
            ComputeBudgetProgram.setComputeUnitLimit({ units }),
            ComputeBudgetProgram.setComputeUnitPrice({ microLamports }),
            ...instructions,
        ];
    }
    config() {
        return this.program.account.config.fetch(this.pda.config());
    }
    configOrNull() {
        return this.program.account.config.fetchNullable(this.pda.config());
    }
    /**
     * Reads a pool. Checks the account is owned by this program: Anchor's own
     * `fetch` checks only the 8-byte tag, so a look-alike account under another
     * program would decode as a pool with attacker-chosen contents.
     */
    async pool(pool) {
        const info = await this.connection.getAccountInfo(pool, "confirmed");
        if (!info)
            throw new Error(`Account does not exist or has no data ${pool.toBase58()}`);
        if (!info.owner.equals(this.programId))
            throw new Error(`${pool.toBase58()} is not an account of this program`);
        return this.program.coder.accounts.decode("pool", info.data);
    }
    async pools() {
        return this.program.account.pool.all();
    }
    position(pool, owner) {
        return this.program.account.position.fetchNullable(this.pda.position(pool, owner));
    }
    /** Every position in a pool. Used by payout runs and invariant checks. */
    positions(pool) {
        return this.program.account.position.all([{ memcmp: { offset: 8, bytes: pool.toBase58() } }]);
    }
    phase(pool, index) {
        return this.program.account.salePhase.fetchNullable(this.pda.phase(pool, index));
    }
    order(pool, maker, orderId) {
        return this.program.account.order.fetchNullable(this.pda.order(pool, maker, orderId));
    }
    /** Open orders of a pool, optionally one side or one maker. */
    orders(pool, filter = {}) {
        const filters = [{ memcmp: { offset: ORDER_POOL_OFFSET, bytes: pool.toBase58() } }];
        if (filter.side) {
            // memcmp takes base58: the single byte 0 (bid) encodes as "1", byte 1 (ask) as "2".
            filters.push({ memcmp: { offset: ORDER_SIDE_OFFSET, bytes: SIDE_BYTE[filter.side] === 0 ? "1" : "2" } });
        }
        if (filter.maker) {
            filters.push({ memcmp: { offset: ORDER_MAKER_OFFSET, bytes: filter.maker.toBase58() } });
        }
        return this.program.account.order.all(filters);
    }
    kyc(wallet) {
        return this.program.account.kycRecord.fetchNullable(this.pda.kyc(wallet));
    }
    provenance(pool, version) {
        return this.program.account.provenanceRecord.fetchNullable(this.pda.provenance(pool, version));
    }
    /** Every certificate version ever issued for a pool, oldest first. */
    async provenanceHistory(pool) {
        const { provenanceVersion } = await this.pool(pool);
        const versions = Array.from({ length: provenanceVersion }, (_, i) => i + 1);
        const records = await Promise.all(versions.map((v) => this.provenance(pool, v)));
        return records.filter((r) => r !== null);
    }
    /** Whole payment base units a position could claim right now. */
    async claimable(pool, owner) {
        const [poolState, position] = await Promise.all([this.pool(pool), this.position(pool, owner)]);
        if (!position)
            return 0n;
        const scale = 1000000000000n;
        const units = BigInt(position.unitsWallet.toString()) +
            BigInt(position.unitsListed.toString()) +
            BigInt(position.unitsInventory.toString());
        const delta = BigInt(poolState.yieldIndex.toString()) - BigInt(position.indexSnapshot.toString());
        return (BigInt(position.accruedScaled.toString()) + units * delta) / scale;
    }
    /**
     * The fee recipient's associated token account for a payment mint. Fees from
     * deposits and releases land here; create it (idempotently) before use.
     */
    async feeAccount(paymentMint) {
        const config = await this.program.account.config.fetch(this.pda.config());
        return getAssociatedTokenAddressSync(paymentMint, config.feeRecipient, true, await this.paymentTokenProgram(paymentMint));
    }
    /** The most paused time one pool's deadline moves by (the program's MAX_PAUSE_CREDIT), in seconds. */
    static MAX_PAUSE_CREDIT_SECONDS = 30 * 24 * 60 * 60;
    /**
     * The fill deadline with the time PRIMARY has spent paused since the pool
     * was created added on, up to 30 days, the way the program counts it
     * (DESIGN 6.3a). Without `config` this is the stored deadline. Zero for
     * pools with no deadline.
     */
    static effectiveDeadline(pool, config, nowSeconds) {
        const deadline = pool.fillDeadline.toNumber();
        if (deadline === 0 || !config)
            return deadline;
        const running = config.primaryPauseOpen ? Math.max(0, nowSeconds - config.primaryPausedSince.toNumber()) : 0;
        const paused = Math.max(0, config.primaryPausedSeconds.toNumber() + running - (pool.primaryPausedAtCreate?.toNumber() ?? 0));
        return deadline + Math.min(paused, ClientCore.MAX_PAUSE_CREDIT_SECONDS);
    }
    /**
     * Pool state for display: funding, funded, or failed (refunds open). Pass
     * `config` so time sales spent paused is counted the way the program does.
     * A pool moved past Active with units unsold has failed too: it can never
     * sell out, and the program opens refunds at once.
     */
    static saleStatus(pool, nowSeconds, config) {
        if (pool.unitsInventory.isZero())
            return "funded";
        const deadline = ClientCore.effectiveDeadline(pool, config, nowSeconds);
        if (deadline === 0)
            return "funding";
        const ended = pool.state !== undefined && ("matured" in pool.state || "closed" in pool.state);
        if (nowSeconds > deadline || ended)
            return "failed";
        return "funding";
    }
}
