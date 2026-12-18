/** Types and small helpers shared by the client modules. */
import BN from "bn.js";
/** A wallet that is only ever asked for its address. Enough for reads and for building instructions. */
export const readOnlyWallet = (publicKey) => ({
    publicKey,
    signTransaction: async () => {
        throw new Error("This client does not sign. Sign the transaction with the user's wallet.");
    },
    signAllTransactions: async () => {
        throw new Error("This client does not sign. Sign the transaction with the user's wallet.");
    },
});
/** Byte offsets inside an Order account, fixed by the program for indexers (DESIGN 5.7). */
export const ORDER_POOL_OFFSET = 8;
export const ORDER_SIDE_OFFSET = 40;
export const ORDER_MAKER_OFFSET = 41;
export const SIDE_BYTE = { bid: 0, ask: 1 };
export const bn = (value) => new BN(value.toString());
export const stateArg = (state) => ({ [state]: {} });
export function hash32(value, label) {
    const bytes = value ?? new Uint8Array(32);
    if (bytes.length !== 32)
        throw new Error(`${label} must be 32 bytes`);
    return Array.from(bytes);
}
