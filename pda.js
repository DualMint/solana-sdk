/** Program-derived addresses. Seeds mirror programs/dm_market/src/constants.rs. */
import { PublicKey } from "@solana/web3.js";
const text = (value) => new TextEncoder().encode(value);
function u64le(value) {
    const out = new Uint8Array(8);
    new DataView(out.buffer).setBigUint64(0, BigInt(value), true);
    return out;
}
function u32le(value) {
    const out = new Uint8Array(4);
    new DataView(out.buffer).setUint32(0, value, true);
    return out;
}
function u16le(value) {
    const out = new Uint8Array(2);
    new DataView(out.buffer).setUint16(0, value, true);
    return out;
}
const find = (programId, seeds) => PublicKey.findProgramAddressSync(seeds, programId)[0];
/** Every address the program derives, for one program id. */
export function pdas(programId) {
    return {
        config: () => find(programId, [text("config")]),
        paymentMint: (mint) => find(programId, [text("payment_mint"), mint.toBytes()]),
        pool: (poolId) => find(programId, [text("pool"), u64le(poolId)]),
        unitMint: (pool) => find(programId, [text("mint"), pool.toBytes()]),
        unitVault: (pool) => find(programId, [text("unit_vault"), pool.toBytes()]),
        bidVault: (pool) => find(programId, [text("bid_vault"), pool.toBytes()]),
        yieldVault: (pool) => find(programId, [text("yield_vault"), pool.toBytes()]),
        saleVault: (pool) => find(programId, [text("sale_vault"), pool.toBytes()]),
        position: (pool, owner) => find(programId, [text("position"), pool.toBytes(), owner.toBytes()]),
        provenance: (pool, version) => find(programId, [text("provenance"), pool.toBytes(), u32le(version)]),
        phase: (pool, index) => find(programId, [text("phase"), pool.toBytes(), u16le(index)]),
        receipt: (phase, buyer) => find(programId, [text("receipt"), phase.toBytes(), buyer.toBytes()]),
        kyc: (wallet) => find(programId, [text("kyc"), wallet.toBytes()]),
        ownerAllow: (owner) => find(programId, [text("owner_allow"), owner.toBytes()]),
        order: (pool, maker, orderId) => find(programId, [text("order"), pool.toBytes(), maker.toBytes(), u64le(orderId)]),
    };
}
