import { PublicKey } from "@solana/web3.js";
import type { ClientCore } from "./core.js";
export declare const ordersMethods: {
    placeListing(this: ClientCore, args: {
        seller: PublicKey;
        pool: PublicKey;
        units: bigint | number;
        price: bigint | number;
        expiresAt: bigint | number;
        payer?: PublicKey;
    }): Promise<{
        instruction: import("@solana/web3.js").TransactionInstruction;
        orderId: bigint;
    }>;
    placeBid(this: ClientCore, args: {
        bidder: PublicKey;
        pool: PublicKey;
        units: bigint | number;
        price: bigint | number;
        expiresAt: bigint | number;
        payer?: PublicKey;
    }): Promise<{
        instruction: import("@solana/web3.js").TransactionInstruction;
        orderId: bigint;
    }>;
    /** Buy from a sell order. `expectedPrice` must equal the order's price. */
    fillListing(this: ClientCore, args: {
        taker: PublicKey;
        pool: PublicKey;
        maker: PublicKey;
        orderId: bigint | number;
        units: bigint | number;
        expectedPrice: bigint | number;
        payer?: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** Sell into a buy order. `expectedPrice` must equal the order's price. */
    fillBid(this: ClientCore, args: {
        taker: PublicKey;
        pool: PublicKey;
        maker: PublicKey;
        orderId: bigint | number;
        units: bigint | number;
        expectedPrice: bigint | number;
        payer?: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
    /** The maker at any time, or anyone once the order has expired. */
    cancelOrder(this: ClientCore, args: {
        caller: PublicKey;
        pool: PublicKey;
        maker: PublicKey;
        orderId: bigint | number;
        payer?: PublicKey;
    }): Promise<import("@solana/web3.js").TransactionInstruction>;
};
