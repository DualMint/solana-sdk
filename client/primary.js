/** Primary sale: positions, purchases, release of proceeds, refunds. */
import { ASSOCIATED_TOKEN_PROGRAM_ID, TOKEN_2022_PROGRAM_ID, getAssociatedTokenAddressSync } from "@solana/spl-token";
import { SystemProgram } from "@solana/web3.js";
import { bn, hash32 } from "./shared.js";
export const primaryMethods = {
    /** Pays escrowed sale proceeds out of a sold-out pool. Anyone may call. */
    async releaseProceeds(args) {
        const pool = await this.pool(args.pool);
        const paymentTokenProgram = await this.paymentTokenProgram(pool.paymentMint);
        return this.program.methods
            .releaseProceeds()
            .accountsPartial({
            caller: args.caller,
            config: this.pda.config(),
            pool: args.pool,
            paymentMint: pool.paymentMint,
            saleVault: pool.saleVault,
            feeAccount: await this.feeAccount(pool.paymentMint),
            proceedsAccount: getAssociatedTokenAddressSync(pool.paymentMint, pool.proceedsRecipient, true, paymentTokenProgram),
            paymentTokenProgram,
        })
            .instruction();
    },
    /** Needed once per pool before the first purchase, bid or receipt of units. */
    openPosition(args) {
        return this.program.methods
            .openPosition()
            .accountsPartial({
            owner: args.owner,
            payer: args.payer ?? args.owner,
            pool: args.pool,
            position: this.pda.position(args.pool, args.owner),
            ownerAllowlist: null,
            systemProgram: SystemProgram.programId,
        })
            .instruction();
    },
    async closePosition(args) {
        const position = await this.position(args.pool, args.owner);
        if (!position)
            throw new Error("No position to close");
        return this.program.methods
            .closePosition()
            .accountsPartial({
            owner: args.owner,
            pool: args.pool,
            position: this.pda.position(args.pool, args.owner),
            rentPayer: position.rentPayer,
        })
            .instruction();
    },
    async buyPrimary(args) {
        const pool = await this.pool(args.pool);
        const phase = this.pda.phase(args.pool, args.phaseIndex);
        const paymentTokenProgram = await this.paymentTokenProgram(pool.paymentMint);
        return this.program.methods
            .buyPrimary({
            units: bn(args.units),
            maxPrice: bn(args.maxPrice),
            allowlistCap: bn(args.allowlist?.cap ?? 0),
            proof: (args.allowlist?.proof ?? []).map((node) => hash32(node, "proof node")),
        })
            .accountsPartial({
            buyer: args.buyer,
            payer: args.payer ?? args.buyer,
            config: this.pda.config(),
            pool: args.pool,
            phase,
            receipt: this.pda.receipt(phase, args.buyer),
            issuerPosition: this.pda.position(args.pool, pool.issuer),
            buyerPosition: this.pda.position(args.pool, args.buyer),
            kycRecord: pool.kycRequired ? this.pda.kyc(args.buyer) : null,
            unitMint: pool.unitMint,
            unitVault: pool.unitVault,
            buyerUnitAccount: this.unitAccount(args.pool, args.buyer),
            paymentMint: pool.paymentMint,
            buyerPaymentAccount: getAssociatedTokenAddressSync(pool.paymentMint, args.buyer, true, paymentTokenProgram),
            saleVault: pool.saleVault,
            unitTokenProgram: TOKEN_2022_PROGRAM_ID,
            paymentTokenProgram,
            associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
            systemProgram: SystemProgram.programId,
        })
            .instruction();
    },
    /**
     * Returns the owner's units and pays back exactly what they paid, once the
     * pool has missed its fill deadline. The owner signs; `payer` covers rent.
     */
    async refund(args) {
        const pool = await this.pool(args.pool);
        const paymentTokenProgram = await this.paymentTokenProgram(pool.paymentMint);
        return this.program.methods
            .refund()
            .accountsPartial({
            owner: args.owner,
            payer: args.payer ?? args.owner,
            // Read for paused time, which does not count against the deadline.
            config: this.pda.config(),
            pool: args.pool,
            issuerPosition: this.pda.position(args.pool, pool.issuer),
            position: this.pda.position(args.pool, args.owner),
            unitMint: pool.unitMint,
            unitVault: pool.unitVault,
            ownerUnitAccount: this.unitAccount(args.pool, args.owner),
            paymentMint: pool.paymentMint,
            saleVault: pool.saleVault,
            ownerPaymentAccount: getAssociatedTokenAddressSync(pool.paymentMint, args.owner, true, paymentTokenProgram),
            unitTokenProgram: TOKEN_2022_PROGRAM_ID,
            paymentTokenProgram,
            associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
            systemProgram: SystemProgram.programId,
        })
            .instruction();
    },
};
