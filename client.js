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
import { SIDE_BYTE } from "./client/shared.js";
import { yieldMethods } from "./client/yield.js";
/**
 * `ClientCore` (reads and helpers) plus one builder module per area
 * (client/admin, pools, primary, orders, yield). Callers see one object:
 * `client.buyPrimary(...)`.
 */
export class MarketClient extends ClientCore {
}
Object.assign(MarketClient.prototype, adminMethods, poolsMethods, primaryMethods, ordersMethods, yieldMethods);
export const SIDE = SIDE_BYTE;
