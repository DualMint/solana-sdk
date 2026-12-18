/**
 * Lease terms of a pool: what the operator pays, for how long, from when.
 * The signed agreement (PDF, fingerprinted on chain) is the legal record;
 * this is its readable summary, stored in the pool's metadata JSON under
 * `properties.lease` so wallets, the site and reconciliation can use it.
 * Pure functions, no environment: safe in the browser.
 */
/** DualMint's rule for every pool (Bill, 2026-11-19). */
export declare const FIRST_PAYMENT_RULE = "Last day of the first full month after the pool sells out";
export interface LeaseTerms {
    operator: string;
    operator_location: string;
    /** USDC the operator pays per machine each month, decimal string. */
    monthly_payment_per_machine: string;
    machines: number;
    units: number;
    term_months: number;
    first_payment: string;
    /** monthly_payment_per_machine × machines / units, decimal string (2 places, rounded down). */
    payout_per_claim: string;
}
/** Builds the summary, working out the payout per claim. */
export declare function leaseTerms(input: {
    operator: string;
    operatorLocation: string;
    monthlyPaymentPerMachine: number;
    machines: number;
    units: number;
    termMonths: number;
}): LeaseTerms;
/** USDC per claim per month, rounded down to the cent so payouts never exceed the lease. */
export declare function payoutPerClaim(monthlyPaymentPerMachine: number, machines: number, units: number): number;
/**
 * The first payment date for a pool that sold out at `soldOutAt`: the last
 * day of the month after the sell-out month (that is the first full month
 * after the sale completes). Returned as a UTC date.
 */
export declare function firstPaymentDate(soldOutAt: Date): Date;
/** Readable attributes for wallets and explorers. */
export declare function leaseAttributes(lease: LeaseTerms): {
    trait_type: string;
    value: string;
}[];
/** Reads `properties.lease` from a metadata JSON, or null. */
export declare function readLease(json: unknown): LeaseTerms | null;
/**
 * Average yearly net return on a claim: what the payouts return beyond the
 * price, over the price, per year. This is the method the live machine pages
 * already quote (AirUp Tung Hotel: $408, $10.80 x 72 months, ~15%), so a new
 * pool's figure is comparable with theirs. $44 for $1.08 x 72 months: 12.8%.
 * Returns a fraction (0.128), or null when the payouts do not return the price.
 */
export declare function averageAnnualReturn(price: number, monthlyPayout: number, months: number): number | null;
/**
 * Annual return on a claim (IRR, nominal: monthly rate × 12) for a price paid
 * now and `months` equal monthly payouts. Not what the site quotes (see
 * averageAnnualReturn); kept for analysis. Example: $44 for $1.08 × 72
 * months is about 21% a year, not 29.5%. Returns a fraction (0.21), or null
 * when the payouts do not even return the price.
 */
export declare function annualReturn(price: number, monthlyPayout: number, months: number): number | null;
