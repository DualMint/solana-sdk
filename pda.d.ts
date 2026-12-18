/** Program-derived addresses. Seeds mirror programs/dm_market/src/constants.rs. */
import { PublicKey } from "@solana/web3.js";
/** Every address the program derives, for one program id. */
export declare function pdas(programId: PublicKey): {
    config: () => PublicKey;
    paymentMint: (mint: PublicKey) => PublicKey;
    pool: (poolId: bigint | number) => PublicKey;
    unitMint: (pool: PublicKey) => PublicKey;
    unitVault: (pool: PublicKey) => PublicKey;
    bidVault: (pool: PublicKey) => PublicKey;
    yieldVault: (pool: PublicKey) => PublicKey;
    saleVault: (pool: PublicKey) => PublicKey;
    position: (pool: PublicKey, owner: PublicKey) => PublicKey;
    provenance: (pool: PublicKey, version: number) => PublicKey;
    phase: (pool: PublicKey, index: number) => PublicKey;
    receipt: (phase: PublicKey, buyer: PublicKey) => PublicKey;
    kyc: (wallet: PublicKey) => PublicKey;
    ownerAllow: (owner: PublicKey) => PublicKey;
    order: (pool: PublicKey, maker: PublicKey, orderId: bigint | number) => PublicKey;
};
export type Pdas = ReturnType<typeof pdas>;
