import { PublicKey } from "@solana/web3.js";
import { type PoolState, type ProvenanceInput, type PhaseInput } from "./shared.js";
import type { ClientCore } from "./core.js";
export declare const poolsMethods: {
    createPool(this: ClientCore, args: {
        operator: PublicKey;
        paymentMint: PublicKey;
        expectedPoolId: bigint | number;
        unitsTotal: bigint | number;
        name: string;
        symbol: string;
        uri: string;
        issuer: PublicKey;
        proceedsRecipient: PublicKey;
        distributor: PublicKey;
        kycRequired: boolean;
        /** Unix seconds. If the pool is not sold out by then, buyers can refund. */
        fillDeadline: bigint | number;
        /** Basis points of sale proceeds, taken when proceeds are released. */
        originationFeeBps: number;
        /** Basis points of each yield deposit (gross cash flow). */
        processingFeeBps: number;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** The first certificate. A pool cannot be made active without it. */
    issueProvenance(this: ClientCore, args: {
        operator: PublicKey;
        pool: PublicKey;
    } & ProvenanceInput): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** A new certificate version. `note` is required. */
    amendProvenance(this: ClientCore, args: {
        admin: PublicKey;
        pool: PublicKey;
    } & ProvenanceInput): Promise<import("@solana/web3.js").TransactionInstruction>;
    updatePoolMetadata(this: ClientCore, args: {
        operator: PublicKey;
        pool: PublicKey;
        name?: string;
        symbol?: string;
        uri?: string;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    setPoolState(this: ClientCore, args: {
        admin: PublicKey;
        pool: PublicKey;
        state: PoolState;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    setPoolRoles(this: ClientCore, args: {
        admin: PublicKey;
        pool: PublicKey;
        distributor?: PublicKey;
        proceedsRecipient?: PublicKey;
        kycRequired?: boolean;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /**
     * `index` is the new phase's number (the pool's current phase count). Pass
     * it when the pool does not exist on chain yet, e.g. in a proposal queued
     * behind `create_pool`; otherwise it is read from the pool.
     *
     * `admin` must sign too once the pool is out of Draft (review 2026-12): the
     * operator alone cannot change the terms of a running sale. When the
     * operator and the admin are the same multisig vault, pass the vault twice.
     */
    createPhase(this: ClientCore, args: {
        operator: PublicKey;
        admin?: PublicKey;
        pool: PublicKey;
        index?: number;
    } & PhaseInput): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** Changes a phase that has not started. `admin` must sign too once the pool is out of Draft. */
    updatePhase(this: ClientCore, args: {
        operator: PublicKey;
        admin?: PublicKey;
        pool: PublicKey;
        index: number;
    } & PhaseInput): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** Stops a phase and frees its unsold allocation. The operator alone may do this at any time. */
    closePhase(this: ClientCore, args: {
        operator: PublicKey;
        pool: PublicKey;
        index: number;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** Admin: more time to sell out. Later only, and only before the deadline passes. */
    /**
     * Admin: close a pool marked Closed that nobody holds (never sold, or fully
     * refunded) and return its rent to whoever paid for it. Burns the units,
     * closes vaults, phases, the unsold-units record and the pool. Certificate
     * records, metadata and the mint are kept.
     */
    closePool(this: ClientCore, args: {
        admin: PublicKey;
        pool: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /**
     * Signed by the pool's proceeds recipient, once. `releaseProceeds` fails
     * until it has, and again after `setPoolRoles` names a new recipient.
     */
    acceptProceedsRecipient(this: ClientCore, args: {
        proceedsRecipient: PublicKey;
        pool: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** Only while the pool is Active and before its deadline passes. */
    extendFillDeadline(this: ClientCore, args: {
        admin: PublicKey;
        pool: PublicKey;
        newDeadline: bigint | number;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
};
