/**
 * Lease terms of a pool: what the operator pays, for how long, from when.
 * The signed agreement (PDF, fingerprinted on chain) is the legal record;
 * this is its readable summary, stored in the pool's metadata JSON under
 * `properties.lease` so wallets, the site and reconciliation can use it.
 * Pure functions, no environment: safe in the browser.
 */
/** DualMint's rule for every pool (Bill, 2026-11-19). */
export const FIRST_PAYMENT_RULE = "Last day of the first full month after the pool sells out";
/** Builds the summary, working out the payout per claim. */
export function leaseTerms(input) {
    if (!(input.monthlyPaymentPerMachine > 0))
        throw new Error("monthly payment per machine must be positive");
    if (!(input.machines > 0) || !(input.units > 0))
        throw new Error("machines and units must be positive");
    if (!Number.isInteger(input.termMonths) || input.termMonths < 1)
        throw new Error("lease term must be a whole number of months");
    return {
        operator: input.operator,
        operator_location: input.operatorLocation,
        monthly_payment_per_machine: input.monthlyPaymentPerMachine.toFixed(2),
        machines: input.machines,
        units: input.units,
        term_months: input.termMonths,
        first_payment: FIRST_PAYMENT_RULE,
        payout_per_claim: payoutPerClaim(input.monthlyPaymentPerMachine, input.machines, input.units).toFixed(2),
    };
}
/** USDC per claim per month, rounded down to the cent so payouts never exceed the lease. */
export function payoutPerClaim(monthlyPaymentPerMachine, machines, units) {
    // Whole cents: 115 / 100 in floating point is 1.1499…, which would floor to 1.14.
    const cents = Math.round(monthlyPaymentPerMachine * 100) * machines;
    return Math.floor(cents / units) / 100;
}
/**
 * The first payment date for a pool that sold out at `soldOutAt`: the last
 * day of the month after the sell-out month (that is the first full month
 * after the sale completes). Returned as a UTC date.
 */
export function firstPaymentDate(soldOutAt) {
    // Day 0 of the month two ahead is the last day of the month one ahead.
    return new Date(Date.UTC(soldOutAt.getUTCFullYear(), soldOutAt.getUTCMonth() + 2, 0));
}
/** Readable attributes for wallets and explorers. */
export function leaseAttributes(lease) {
    return [
        { trait_type: "Lease term", value: `${lease.term_months} months` },
        { trait_type: "Lease payment per machine", value: `${lease.monthly_payment_per_machine} USDC a month` },
        { trait_type: "Payout per claim", value: `${lease.payout_per_claim} USDC a month before DualMint fees` },
        { trait_type: "First payment", value: lease.first_payment },
    ];
}
/** Reads `properties.lease` from a metadata JSON, or null. */
export function readLease(json) {
    const lease = json?.properties?.lease;
    return lease && typeof lease.term_months === "number" && lease.payout_per_claim ? lease : null;
}
/**
 * Average yearly net return on a claim: what the payouts return beyond the
 * price, over the price, per year. This is the method the live machine pages
 * already quote (AirUp Tung Hotel: $408, $10.80 x 72 months, ~15%), so a new
 * pool's figure is comparable with theirs. $44 for $1.08 x 72 months: 12.8%.
 * Returns a fraction (0.128), or null when the payouts do not return the price.
 */
export function averageAnnualReturn(price, monthlyPayout, months) {
    if (!(price > 0) || !(monthlyPayout > 0) || !(months > 0))
        return null;
    const back = monthlyPayout * months;
    if (back <= price)
        return null;
    return (back - price) / price / (months / 12);
}
/**
 * Annual return on a claim (IRR, nominal: monthly rate × 12) for a price paid
 * now and `months` equal monthly payouts. Not what the site quotes (see
 * averageAnnualReturn); kept for analysis. Example: $44 for $1.08 × 72
 * months is about 21% a year, not 29.5%. Returns a fraction (0.21), or null
 * when the payouts do not even return the price.
 */
export function annualReturn(price, monthlyPayout, months) {
    if (!(price > 0) || !(monthlyPayout > 0) || !(months > 0))
        return null;
    if (monthlyPayout * months <= price)
        return null;
    const pv = (i) => (i === 0 ? monthlyPayout * months : (monthlyPayout * (1 - (1 + i) ** -months)) / i);
    let lo = 0;
    let hi = 1; // 100% a month: far above any lease
    for (let k = 0; k < 100; k++) {
        const mid = (lo + hi) / 2;
        if (pv(mid) > price)
            lo = mid;
        else
            hi = mid;
    }
    return ((lo + hi) / 2) * 12;
}
