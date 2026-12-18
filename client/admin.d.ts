/** Admin: config, roles, pause, payment mints, pool fee ceilings, KYC. */
import { PublicKey } from "@solana/web3.js";
import type { ClientCore } from "./core.js";
export declare const adminMethods: {
    initializeConfig(this: ClientCore, args: {
        upgradeAuthority: PublicKey;
        programData: PublicKey;
        admin: PublicKey;
        operator: PublicKey;
        pauser: PublicKey;
        kycAuthority: PublicKey;
        feeRecipient: PublicKey;
        feeBps: number;
        maxFeeBps: number;
        cpiGuardEnabled: boolean;
        maxOrderDuration: bigint | number;
        maxOpenOrdersPerPosition: number;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    addPaymentMint(this: ClientCore, args: {
        admin: PublicKey;
        mint: PublicKey;
        minOrderNotional: bigint | number;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    setPaused(this: ClientCore, args: {
        authority: PublicKey;
        setFlags: number;
        clearFlags: number;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** Admin: change operator, pauser or KYC authority. `undefined` leaves a role unchanged. */
    setRoles(this: ClientCore, args: {
        admin: PublicKey;
        operator?: PublicKey;
        pauser?: PublicKey;
        kycAuthority?: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** Admin, step 1 of 2: nominate a new admin (e.g. a Squads vault). */
    transferAdmin(this: ClientCore, args: {
        admin: PublicKey;
        newAdmin: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** Step 2 of 2: the nominated admin accepts. */
    acceptAdmin(this: ClientCore, args: {
        pendingAdmin: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    setKyc(this: ClientCore, args: {
        kycAuthority: PublicKey;
        wallet: PublicKey;
        expiresAt: bigint | number;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    revokeKyc(this: ClientCore, args: {
        kycAuthority: PublicKey;
        wallet: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** Admin: ceilings for new pools' origination and processing fees (basis points). */
    setPoolFeeCaps(this: ClientCore, args: {
        admin: PublicKey;
        maxOriginationFeeBps?: number;
        maxProcessingFeeBps?: number;
        maxFillWindowSecs?: bigint | number;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
};
