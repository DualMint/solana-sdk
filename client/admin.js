/** Admin: config, roles, pause, payment mints, pool fee ceilings, KYC. */
import { SystemProgram } from "@solana/web3.js";
import { bn } from "./shared.js";
export const adminMethods = {
    initializeConfig(args) {
        return this.program.methods
            .initializeConfig({
            admin: args.admin,
            operator: args.operator,
            pauser: args.pauser,
            kycAuthority: args.kycAuthority,
            feeRecipient: args.feeRecipient,
            feeBps: args.feeBps,
            maxFeeBps: args.maxFeeBps,
            cpiGuardEnabled: args.cpiGuardEnabled,
            maxOrderDuration: bn(args.maxOrderDuration),
            maxOpenOrdersPerPosition: args.maxOpenOrdersPerPosition,
        })
            .accountsPartial({
            upgradeAuthority: args.upgradeAuthority,
            config: this.pda.config(),
            program: this.programId,
            programData: args.programData,
            systemProgram: SystemProgram.programId,
        })
            .instruction();
    },
    addPaymentMint(args) {
        return this.program.methods
            .addPaymentMint(bn(args.minOrderNotional))
            .accountsPartial({
            admin: args.admin,
            config: this.pda.config(),
            mint: args.mint,
            paymentMint: this.pda.paymentMint(args.mint),
            systemProgram: SystemProgram.programId,
        })
            .instruction();
    },
    setPaused(args) {
        return this.program.methods
            .setPaused(args.setFlags, args.clearFlags)
            .accountsPartial({ authority: args.authority, config: this.pda.config() })
            .instruction();
    },
    /** Admin: change operator, pauser or KYC authority. `undefined` leaves a role unchanged. */
    setRoles(args) {
        return this.program.methods
            .setRoles({ operator: args.operator ?? null, pauser: args.pauser ?? null, kycAuthority: args.kycAuthority ?? null })
            .accountsPartial({ admin: args.admin, config: this.pda.config() })
            .instruction();
    },
    /** Admin, step 1 of 2: nominate a new admin (e.g. a Squads vault). */
    transferAdmin(args) {
        return this.program.methods
            .transferAdmin(args.newAdmin)
            .accountsPartial({ admin: args.admin, config: this.pda.config() })
            .instruction();
    },
    /** Step 2 of 2: the nominated admin accepts. */
    acceptAdmin(args) {
        return this.program.methods
            .acceptAdmin()
            .accountsPartial({ pendingAdmin: args.pendingAdmin, config: this.pda.config() })
            .instruction();
    },
    setKyc(args) {
        return this.program.methods
            .setKyc(args.wallet, bn(args.expiresAt))
            .accountsPartial({
            kycAuthority: args.kycAuthority,
            config: this.pda.config(),
            kycRecord: this.pda.kyc(args.wallet),
            systemProgram: SystemProgram.programId,
        })
            .instruction();
    },
    revokeKyc(args) {
        return this.program.methods
            .revokeKyc()
            .accountsPartial({
            kycAuthority: args.kycAuthority,
            config: this.pda.config(),
            kycRecord: this.pda.kyc(args.wallet),
        })
            .instruction();
    },
    /** Admin: ceilings for new pools' origination and processing fees (basis points). */
    setPoolFeeCaps(args) {
        return this.program.methods
            .updateConfig({
            feeRecipient: null,
            feeBps: null,
            maxFeeBps: null,
            cpiGuardEnabled: null,
            maxOrderDuration: null,
            maxOpenOrdersPerPosition: null,
            maxOriginationFeeBps: args.maxOriginationFeeBps ?? null,
            maxProcessingFeeBps: args.maxProcessingFeeBps ?? null,
            maxFillWindow: args.maxFillWindowSecs === undefined ? null : bn(args.maxFillWindowSecs),
        })
            .accountsPartial({ admin: args.admin, config: this.pda.config() })
            .instruction();
    },
};
