import { PublicKey } from "@solana/web3.js";
import type { ClientCore } from "./core.js";
export declare const yieldMethods: {
    /** `amount` is gross cash flow; the pool's processing fee comes off it. */
    depositYield(this: ClientCore, args: {
        distributor: PublicKey;
        pool: PublicKey;
        amount: bigint | number;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /**
     * Pays a position's yield to its owner's own token account.
     * With `payer` set to someone else this is `claim_for`: anyone can push a
     * holder's payout, and it can only land in the holder's account.
     */
    claim(this: ClientCore, args: {
        owner: PublicKey;
        pool: PublicKey;
        payer?: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
};
