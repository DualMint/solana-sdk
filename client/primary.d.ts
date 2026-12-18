import { PublicKey } from "@solana/web3.js";
import type { ClientCore } from "./core.js";
export declare const primaryMethods: {
    /** Pays escrowed sale proceeds out of a sold-out pool. Anyone may call. */
    releaseProceeds(this: ClientCore, args: {
        caller: PublicKey;
        pool: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** Needed once per pool before the first purchase, bid or receipt of units. */
    openPosition(this: ClientCore, args: {
        owner: PublicKey;
        pool: PublicKey;
        payer?: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    closePosition(this: ClientCore, args: {
        owner: PublicKey;
        pool: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    buyPrimary(this: ClientCore, args: {
        buyer: PublicKey;
        pool: PublicKey;
        phaseIndex: number;
        units: bigint | number;
        /** The most the buyer will pay per unit. */
        maxPrice: bigint | number;
        payer?: PublicKey;
        /** For an allowlisted phase. */
        allowlist?: {
            cap: bigint | number;
            proof: Uint8Array[];
        };
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /**
     * Returns the owner's units and pays back exactly what they paid, once the
     * pool has missed its fill deadline. The owner signs; `payer` covers rent.
     */
    refund(this: ClientCore, args: {
        owner: PublicKey;
        pool: PublicKey;
        payer?: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
};
