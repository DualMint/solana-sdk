/** Pools: creation, provenance, metadata, state, roles, sale phases, fill deadline. */
import { TOKEN_2022_PROGRAM_ID, getAssociatedTokenAddressSync } from "@solana/spl-token";
import { SYSVAR_INSTRUCTIONS_PUBKEY, SystemProgram } from "@solana/web3.js";
import { bn, hash32, stateArg } from "./shared.js";
function provenanceArgs(client, input) {
    return {
        certificateHash: hash32(input.certificateHash, "certificateHash"),
        certificateUri: input.certificateUri,
        agreementHash: hash32(input.agreementHash, "agreementHash"),
        agreementUri: input.agreementUri ?? "",
        note: input.note ?? "",
    };
}
export const poolsMethods = {
    async createPool(args) {
        const pool = this.pda.pool(args.expectedPoolId);
        const unitMint = this.pda.unitMint(pool);
        return this.program.methods
            .createPool({
            expectedPoolId: bn(args.expectedPoolId),
            unitsTotal: bn(args.unitsTotal),
            name: args.name,
            symbol: args.symbol,
            uri: args.uri,
            issuer: args.issuer,
            proceedsRecipient: args.proceedsRecipient,
            distributor: args.distributor,
            kycRequired: args.kycRequired,
            fillDeadline: bn(args.fillDeadline),
            originationFeeBps: args.originationFeeBps,
            processingFeeBps: args.processingFeeBps,
        })
            .accountsPartial({
            operator: args.operator,
            config: this.pda.config(),
            pool,
            unitMint,
            unitMetadata: this.unitMetadata(unitMint),
            unitVault: this.pda.unitVault(pool),
            paymentMint: args.paymentMint,
            paymentMintConfig: this.pda.paymentMint(args.paymentMint),
            bidVault: this.pda.bidVault(pool),
            yieldVault: this.pda.yieldVault(pool),
            saleVault: this.pda.saleVault(pool),
            issuerPosition: this.pda.position(pool, args.issuer),
            unitTokenProgram: TOKEN_2022_PROGRAM_ID,
            paymentTokenProgram: await this.paymentTokenProgram(args.paymentMint),
            tokenMetadataProgram: this.tokenMetadataProgram,
            systemProgram: SystemProgram.programId,
            sysvarInstructions: SYSVAR_INSTRUCTIONS_PUBKEY,
        })
            .instruction();
    },
    /** The first certificate. A pool cannot be made active without it. */
    issueProvenance(args) {
        return this.program.methods
            .issueProvenance(provenanceArgs(this, args))
            .accountsPartial({
            operator: args.operator,
            config: this.pda.config(),
            pool: args.pool,
            provenanceRecord: this.pda.provenance(args.pool, 1),
            systemProgram: SystemProgram.programId,
        })
            .instruction();
    },
    /** A new certificate version. `note` is required. */
    async amendProvenance(args) {
        const { provenanceVersion } = await this.pool(args.pool);
        return this.program.methods
            .amendProvenance(provenanceArgs(this, args))
            .accountsPartial({
            admin: args.admin,
            config: this.pda.config(),
            pool: args.pool,
            provenanceRecord: this.pda.provenance(args.pool, provenanceVersion + 1),
            systemProgram: SystemProgram.programId,
        })
            .instruction();
    },
    updatePoolMetadata(args) {
        const unitMint = this.pda.unitMint(args.pool);
        return this.program.methods
            .updatePoolMetadata({ name: args.name ?? null, symbol: args.symbol ?? null, uri: args.uri ?? null })
            .accountsPartial({
            operator: args.operator,
            config: this.pda.config(),
            pool: args.pool,
            unitMint,
            unitMetadata: this.unitMetadata(unitMint),
            unitTokenProgram: TOKEN_2022_PROGRAM_ID,
            tokenMetadataProgram: this.tokenMetadataProgram,
            systemProgram: SystemProgram.programId,
            sysvarInstructions: SYSVAR_INSTRUCTIONS_PUBKEY,
        })
            .instruction();
    },
    setPoolState(args) {
        return this.program.methods
            .setPoolState(stateArg(args.state))
            .accountsPartial({ admin: args.admin, config: this.pda.config(), pool: args.pool })
            .instruction();
    },
    setPoolRoles(args) {
        return this.program.methods
            .setPoolRoles({
            distributor: args.distributor ?? null,
            proceedsRecipient: args.proceedsRecipient ?? null,
            kycRequired: args.kycRequired ?? null,
        })
            .accountsPartial({ admin: args.admin, config: this.pda.config(), pool: args.pool })
            .instruction();
    },
    /**
     * `index` is the new phase's number (the pool's current phase count). Pass
     * it when the pool does not exist on chain yet, e.g. in a proposal queued
     * behind `create_pool`; otherwise it is read from the pool.
     *
     * `admin` must sign too once the pool is out of Draft (review 2026-12): the
     * operator alone cannot change the terms of a running sale. When the
     * operator and the admin are the same multisig vault, pass the vault twice.
     */
    async createPhase(args) {
        const phaseCount = args.index ?? (await this.pool(args.pool)).phaseCount;
        return this.program.methods
            .createPhase({
            startTs: bn(args.startTs),
            endTs: bn(args.endTs),
            price: bn(args.price),
            phaseCap: bn(args.phaseCap),
            perWalletCap: bn(args.perWalletCap),
            merkleRoot: hash32(args.merkleRoot, "merkleRoot"),
        })
            .accountsPartial({
            operator: args.operator,
            config: this.pda.config(),
            pool: args.pool,
            phase: this.pda.phase(args.pool, phaseCount),
            systemProgram: SystemProgram.programId,
            admin: args.admin ?? null,
        })
            .instruction();
    },
    /** Changes a phase that has not started. `admin` must sign too once the pool is out of Draft. */
    updatePhase(args) {
        return this.program.methods
            .updatePhase({
            startTs: bn(args.startTs),
            endTs: bn(args.endTs),
            price: bn(args.price),
            phaseCap: bn(args.phaseCap),
            perWalletCap: bn(args.perWalletCap),
            merkleRoot: hash32(args.merkleRoot, "merkleRoot"),
        })
            .accountsPartial({
            operator: args.operator,
            config: this.pda.config(),
            pool: args.pool,
            phase: this.pda.phase(args.pool, args.index),
            admin: args.admin ?? null,
        })
            .instruction();
    },
    /** Stops a phase and frees its unsold allocation. The operator alone may do this at any time. */
    closePhase(args) {
        return this.program.methods
            .closePhase()
            .accountsPartial({
            operator: args.operator,
            config: this.pda.config(),
            pool: args.pool,
            phase: this.pda.phase(args.pool, args.index),
            admin: null,
        })
            .instruction();
    },
    /** Admin: more time to sell out. Later only, and only before the deadline passes. */
    /**
     * Admin: close a pool marked Closed that nobody holds (never sold, or fully
     * refunded) and return its rent to whoever paid for it. Burns the units,
     * closes vaults, phases, the unsold-units record and the pool. Certificate
     * records, metadata and the mint are kept.
     */
    async closePool(args) {
        const pool = await this.pool(args.pool);
        const issuerPosition = this.pda.position(args.pool, pool.issuer);
        const position = await this.program.account.position.fetch(issuerPosition);
        const config = await this.config();
        const paymentTokenProgram = await this.paymentTokenProgram(pool.paymentMint);
        const phases = Array.from({ length: pool.phaseCount }, (_, i) => ({ pubkey: this.pda.phase(args.pool, i), isSigner: false, isWritable: true }));
        return this.program.methods
            .closePool()
            .accountsPartial({
            admin: args.admin,
            config: this.pda.config(),
            pool: args.pool,
            issuerPosition,
            rentReceiver: position.rentPayer,
            unitMint: pool.unitMint,
            unitVault: pool.unitVault,
            paymentMint: pool.paymentMint,
            bidVault: pool.bidVault,
            yieldVault: pool.yieldVault,
            saleVault: pool.saleVault,
            feeAccount: getAssociatedTokenAddressSync(pool.paymentMint, config.feeRecipient, true, paymentTokenProgram),
            unitTokenProgram: TOKEN_2022_PROGRAM_ID,
            paymentTokenProgram,
        })
            .remainingAccounts(phases)
            .instruction();
    },
    /**
     * Signed by the pool's proceeds recipient, once. `releaseProceeds` fails
     * until it has, and again after `setPoolRoles` names a new recipient.
     */
    acceptProceedsRecipient(args) {
        return this.program.methods
            .acceptProceedsRecipient()
            .accountsPartial({ proceedsRecipient: args.proceedsRecipient, pool: args.pool })
            .instruction();
    },
    /** Only while the pool is Active and before its deadline passes. */
    extendFillDeadline(args) {
        return this.program.methods
            .extendFillDeadline(bn(args.newDeadline))
            .accountsPartial({ admin: args.admin, config: this.pda.config(), pool: args.pool })
            .instruction();
    },
};
