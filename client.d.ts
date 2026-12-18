/**
 * Client for the dm_market program.
 *
 * Reads return decoded accounts. Writes return `TransactionInstruction`s and
 * never sign or send, so the same builders serve a browser wallet, a Privy
 * embedded wallet, a sponsor service and a multisig proposal.
 *
 * Every user instruction takes a `payer`. Leave it out and the user pays their
 * own rent; pass a sponsor to cover it for them (docs/DESIGN.md section 6.8).
 */
import { adminMethods } from "./client/admin.js";
import { ClientCore } from "./client/core.js";
import { ordersMethods } from "./client/orders.js";
import { poolsMethods } from "./client/pools.js";
import { primaryMethods } from "./client/primary.js";
import { yieldMethods } from "./client/yield.js";
export type { OrderSide, PoolState, ProvenanceInput, PhaseInput } from "./client/shared.js";
/** Drops the `this` parameter so the mixed-in builders read as ordinary methods. */
type Methods<T> = {
    [K in keyof T]: T[K] extends (this: ClientCore, ...args: infer A) => infer R ? (...args: A) => R : never;
};
/**
 * `ClientCore` (reads and helpers) plus one builder module per area
 * (client/admin, pools, primary, orders, yield). Callers see one object:
 * `client.buyPrimary(...)`.
 */
export declare class MarketClient extends ClientCore {
}
export interface MarketClient extends Methods<typeof adminMethods>, Methods<typeof poolsMethods>, Methods<typeof primaryMethods>, Methods<typeof ordersMethods>, Methods<typeof yieldMethods> {
}
export declare const SIDE: Record<import("./client.js").OrderSide, number>;
