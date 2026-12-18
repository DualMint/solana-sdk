import { PublicKey, TransactionInstruction } from "@solana/web3.js";
export declare const MEMO_PROGRAM_ID: PublicKey;
export declare const ATTRIBUTION_PREFIX = "dualmint:ref:";
/** Lowercase letters, digits and dashes, 1 to 32 characters. */
export declare const ATTRIBUTION_TAG: RegExp;
export declare function attributionMemo(tag: string): TransactionInstruction;
/** The partner tag in a transaction's log messages, or undefined. */
export declare function attributionTag(logMessages: readonly string[]): string | undefined;
