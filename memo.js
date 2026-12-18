/**
 * Partner attribution. A partner site adds `attributionMemo(tag)` to every buy
 * transaction it builds; DualMint's partner report counts purchases by tag.
 * The SPL Memo program id is a fixed identity of Solana itself, the same on
 * every cluster (like the genesis hashes in cluster.ts), not configuration.
 */
import { Buffer } from "buffer";
import { PublicKey, TransactionInstruction } from "@solana/web3.js";
export const MEMO_PROGRAM_ID = new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr");
export const ATTRIBUTION_PREFIX = "dualmint:ref:";
/** Lowercase letters, digits and dashes, 1 to 32 characters. */
export const ATTRIBUTION_TAG = /^[a-z0-9][a-z0-9-]{0,31}$/;
export function attributionMemo(tag) {
    if (!ATTRIBUTION_TAG.test(tag))
        throw new Error(`partner tag "${tag}" must be lowercase letters, digits and dashes, at most 32 characters`);
    return new TransactionInstruction({
        programId: MEMO_PROGRAM_ID,
        keys: [],
        data: Buffer.from(new TextEncoder().encode(`${ATTRIBUTION_PREFIX}${tag}`)),
    });
}
/** The partner tag in a transaction's log messages, or undefined. */
export function attributionTag(logMessages) {
    for (const line of logMessages) {
        const at = line.indexOf(ATTRIBUTION_PREFIX);
        if (at < 0)
            continue;
        const tag = /^[a-z0-9][a-z0-9-]{0,31}/.exec(line.slice(at + ATTRIBUTION_PREFIX.length))?.[0];
        if (tag)
            return tag;
    }
    return undefined;
}
