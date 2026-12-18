/** Types and small helpers shared by the client modules. */
import BN from "bn.js";
import { PublicKey } from "@solana/web3.js";
export type OrderSide = "bid" | "ask";
export type PoolState = "draft" | "active" | "matured" | "closed";
/** A wallet that is only ever asked for its address. Enough for reads and for building instructions. */
export declare const readOnlyWallet: (publicKey: PublicKey) => {
    publicKey: PublicKey;
    signTransaction: () => Promise<never>;
    signAllTransactions: () => Promise<never>;
};
/** Byte offsets inside an Order account, fixed by the program for indexers (DESIGN 5.7). */
export declare const ORDER_POOL_OFFSET = 8;
export declare const ORDER_SIDE_OFFSET = 40;
export declare const ORDER_MAKER_OFFSET = 41;
export declare const SIDE_BYTE: Record<OrderSide, number>;
export declare const bn: (value: bigint | number) => BN;
export declare const stateArg: (state: PoolState) => never;
export interface ProvenanceInput {
    certificateHash: Uint8Array;
    certificateUri: string;
    agreementHash?: Uint8Array;
    agreementUri?: string;
    note?: string;
}
export interface PhaseInput {
    startTs: bigint | number;
    endTs: bigint | number;
    /** Payment base units per unit. */
    price: bigint | number;
    phaseCap: bigint | number;
    perWalletCap: bigint | number;
    /** Omit for a public phase. */
    merkleRoot?: Uint8Array;
}
export declare function hash32(value: Uint8Array | undefined, label: string): number[];
