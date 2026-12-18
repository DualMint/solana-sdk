/**
 * The client's core: connection, PDAs, account reads and helpers. The
 * transaction builders live in the sibling modules, one per area, and are
 * mixed into `MarketClient` (../client.ts).
 */
import { Program } from "@anchor-lang/core";
import { Connection, PublicKey, type TransactionInstruction } from "@solana/web3.js";
import type { DmMarket } from "../idl/dm_market.js";
import { type Pdas } from "../pda.js";
import { type OrderSide } from "./shared.js";
/**
 * The client's core: connection, PDAs, account reads and helpers. The
 * transaction builders live in the sibling modules, one per area, and are
 * mixed into `MarketClient` (../client.ts).
 */
export declare class ClientCore {
    readonly connection: Connection;
    readonly program: Program<DmMarket>;
    readonly programId: PublicKey;
    readonly pda: Pdas;
    /** Read from the IDL, so the Metaplex program id is not typed anywhere in this codebase. */
    readonly tokenMetadataProgram: PublicKey;
    constructor(connection: Connection, programId: PublicKey);
    /** The Metaplex metadata account for a unit mint. */
    unitMetadata(unitMint: PublicKey): PublicKey;
    unitAccount(pool: PublicKey, owner: PublicKey): PublicKey;
    /** The token program that owns a payment mint (USDC is legacy SPL Token). */
    paymentTokenProgram(paymentMint: PublicKey): Promise<PublicKey>;
    paymentAccount(paymentMint: PublicKey, owner: PublicKey): Promise<PublicKey>;
    /** Prepends a compute-unit limit. Most instructions here need more than the 200k default. */
    static withComputeLimit(units: number, instructions: TransactionInstruction[]): TransactionInstruction[];
    /**
     * Prepends a compute-unit limit and a priority fee (micro-lamports per
     * compute unit). Setting the fee ourselves also stops wallets such as
     * Phantom from inserting their own, which would change the transaction
     * after the sponsor policy was designed around it.
     */
    static withComputeBudget(units: number, microLamports: number, instructions: TransactionInstruction[]): TransactionInstruction[];
    config(): Promise<{
        admin: PublicKey;
        pendingAdmin: PublicKey;
        operator: PublicKey;
        pauser: PublicKey;
        kycAuthority: PublicKey;
        feeRecipient: PublicKey;
        feeBps: number;
        maxFeeBps: number;
        pausedFlags: number;
        cpiGuardEnabled: boolean;
        maxOrderDuration: import("bn.js");
        maxOpenOrdersPerPosition: number;
        poolCount: import("bn.js");
        bump: number;
        maxOriginationFeeBps: number;
        maxProcessingFeeBps: number;
        maxFillWindow: import("bn.js");
        primaryPausedSeconds: import("bn.js");
        primaryPausedSince: import("bn.js");
        primaryPauseOpen: boolean;
        reserved: number[];
    }>;
    configOrNull(): Promise<{
        admin: PublicKey;
        pendingAdmin: PublicKey;
        operator: PublicKey;
        pauser: PublicKey;
        kycAuthority: PublicKey;
        feeRecipient: PublicKey;
        feeBps: number;
        maxFeeBps: number;
        pausedFlags: number;
        cpiGuardEnabled: boolean;
        maxOrderDuration: import("bn.js");
        maxOpenOrdersPerPosition: number;
        poolCount: import("bn.js");
        bump: number;
        maxOriginationFeeBps: number;
        maxProcessingFeeBps: number;
        maxFillWindow: import("bn.js");
        primaryPausedSeconds: import("bn.js");
        primaryPausedSince: import("bn.js");
        primaryPauseOpen: boolean;
        reserved: number[];
    } | null>;
    /**
     * Reads a pool. Checks the account is owned by this program: Anchor's own
     * `fetch` checks only the 8-byte tag, so a look-alike account under another
     * program would decode as a pool with attacker-chosen contents.
     */
    pool(pool: PublicKey): Promise<{
        poolId: import("bn.js");
        unitMint: PublicKey;
        paymentMint: PublicKey;
        unitVault: PublicKey;
        bidVault: PublicKey;
        yieldVault: PublicKey;
        issuer: PublicKey;
        proceedsRecipient: PublicKey;
        distributor: PublicKey;
        unitsTotal: import("bn.js");
        unitsInventory: import("bn.js");
        unitsListed: import("bn.js");
        bidEscrowTotal: import("bn.js");
        yieldIndex: import("bn.js");
        indexRemainder: import("bn.js");
        yieldDepositedTotal: import("bn.js");
        yieldClaimedTotal: import("bn.js");
        state: ({
            active?: undefined;
            matured?: undefined;
            closed?: undefined;
        } & {
            draft: Record<string, never>;
        }) | ({
            draft?: undefined;
            matured?: undefined;
            closed?: undefined;
        } & {
            active: Record<string, never>;
        }) | ({
            draft?: undefined;
            active?: undefined;
            closed?: undefined;
        } & {
            matured: Record<string, never>;
        }) | ({
            draft?: undefined;
            active?: undefined;
            matured?: undefined;
        } & {
            closed: Record<string, never>;
        });
        kycRequired: boolean;
        phaseCount: number;
        phaseUnitsAllocated: import("bn.js");
        provenanceHash: number[];
        provenanceVersion: number;
        bump: number;
        mintBump: number;
        unitVaultBump: number;
        bidVaultBump: number;
        yieldVaultBump: number;
        fillDeadline: import("bn.js");
        saleVault: PublicKey;
        saleEscrowTotal: import("bn.js");
        originationFeeBps: number;
        processingFeeBps: number;
        proceedsReleased: boolean;
        saleVaultBump: number;
        fillDeadlineLimit: import("bn.js");
        primaryPausedAtCreate: import("bn.js");
        proceedsRecipientAccepted: boolean;
        reserved: number[];
    }>;
    pools(): Promise<import("@anchor-lang/core").ProgramAccount<{
        poolId: import("bn.js");
        unitMint: PublicKey;
        paymentMint: PublicKey;
        unitVault: PublicKey;
        bidVault: PublicKey;
        yieldVault: PublicKey;
        issuer: PublicKey;
        proceedsRecipient: PublicKey;
        distributor: PublicKey;
        unitsTotal: import("bn.js");
        unitsInventory: import("bn.js");
        unitsListed: import("bn.js");
        bidEscrowTotal: import("bn.js");
        yieldIndex: import("bn.js");
        indexRemainder: import("bn.js");
        yieldDepositedTotal: import("bn.js");
        yieldClaimedTotal: import("bn.js");
        state: ({
            active?: undefined;
            matured?: undefined;
            closed?: undefined;
        } & {
            draft: Record<string, never>;
        }) | ({
            draft?: undefined;
            matured?: undefined;
            closed?: undefined;
        } & {
            active: Record<string, never>;
        }) | ({
            draft?: undefined;
            active?: undefined;
            closed?: undefined;
        } & {
            matured: Record<string, never>;
        }) | ({
            draft?: undefined;
            active?: undefined;
            matured?: undefined;
        } & {
            closed: Record<string, never>;
        });
        kycRequired: boolean;
        phaseCount: number;
        phaseUnitsAllocated: import("bn.js");
        provenanceHash: number[];
        provenanceVersion: number;
        bump: number;
        mintBump: number;
        unitVaultBump: number;
        bidVaultBump: number;
        yieldVaultBump: number;
        fillDeadline: import("bn.js");
        saleVault: PublicKey;
        saleEscrowTotal: import("bn.js");
        originationFeeBps: number;
        processingFeeBps: number;
        proceedsReleased: boolean;
        saleVaultBump: number;
        fillDeadlineLimit: import("bn.js");
        primaryPausedAtCreate: import("bn.js");
        proceedsRecipientAccepted: boolean;
        reserved: number[];
    }>[]>;
    position(pool: PublicKey, owner: PublicKey): Promise<{
        pool: PublicKey;
        owner: PublicKey;
        unitsWallet: import("bn.js");
        unitsListed: import("bn.js");
        unitsInventory: import("bn.js");
        indexSnapshot: import("bn.js");
        accruedScaled: import("bn.js");
        nextOrderId: import("bn.js");
        openOrders: number;
        bump: number;
        rentPayer: PublicKey;
        primaryPaid: import("bn.js");
        reserved: number[];
    } | null>;
    /** Every position in a pool. Used by payout runs and invariant checks. */
    positions(pool: PublicKey): Promise<import("@anchor-lang/core").ProgramAccount<{
        pool: PublicKey;
        owner: PublicKey;
        unitsWallet: import("bn.js");
        unitsListed: import("bn.js");
        unitsInventory: import("bn.js");
        indexSnapshot: import("bn.js");
        accruedScaled: import("bn.js");
        nextOrderId: import("bn.js");
        openOrders: number;
        bump: number;
        rentPayer: PublicKey;
        primaryPaid: import("bn.js");
        reserved: number[];
    }>[]>;
    phase(pool: PublicKey, index: number): Promise<{
        pool: PublicKey;
        index: number;
        startTs: import("bn.js");
        endTs: import("bn.js");
        price: import("bn.js");
        phaseCap: import("bn.js");
        sold: import("bn.js");
        perWalletCap: import("bn.js");
        merkleRoot: number[];
        closed: boolean;
        bump: number;
    } | null>;
    order(pool: PublicKey, maker: PublicKey, orderId: bigint | number): Promise<{
        pool: PublicKey;
        side: ({
            ask?: undefined;
        } & {
            bid: Record<string, never>;
        }) | ({
            bid?: undefined;
        } & {
            ask: Record<string, never>;
        });
        maker: PublicKey;
        orderId: import("bn.js");
        price: import("bn.js");
        unitsInitial: import("bn.js");
        unitsRemaining: import("bn.js");
        feeBps: number;
        createdAt: import("bn.js");
        expiresAt: import("bn.js");
        bump: number;
        rentPayer: PublicKey;
        reserved: number[];
    } | null>;
    /** Open orders of a pool, optionally one side or one maker. */
    orders(pool: PublicKey, filter?: {
        side?: OrderSide;
        maker?: PublicKey;
    }): Promise<import("@anchor-lang/core").ProgramAccount<{
        pool: PublicKey;
        side: ({
            ask?: undefined;
        } & {
            bid: Record<string, never>;
        }) | ({
            bid?: undefined;
        } & {
            ask: Record<string, never>;
        });
        maker: PublicKey;
        orderId: import("bn.js");
        price: import("bn.js");
        unitsInitial: import("bn.js");
        unitsRemaining: import("bn.js");
        feeBps: number;
        createdAt: import("bn.js");
        expiresAt: import("bn.js");
        bump: number;
        rentPayer: PublicKey;
        reserved: number[];
    }>[]>;
    kyc(wallet: PublicKey): Promise<{
        wallet: PublicKey;
        approved: boolean;
        expiresAt: import("bn.js");
        bump: number;
    } | null>;
    provenance(pool: PublicKey, version: number): Promise<{
        pool: PublicKey;
        version: number;
        certificateHash: number[];
        certificateUri: string;
        agreementHash: number[];
        agreementUri: string;
        issuedAt: import("bn.js");
        issuedBy: PublicKey;
        note: string;
        bump: number;
    } | null>;
    /** Every certificate version ever issued for a pool, oldest first. */
    provenanceHistory(pool: PublicKey): Promise<{
        pool: PublicKey;
        version: number;
        certificateHash: number[];
        certificateUri: string;
        agreementHash: number[];
        agreementUri: string;
        issuedAt: import("bn.js");
        issuedBy: PublicKey;
        note: string;
        bump: number;
    }[]>;
    /** Whole payment base units a position could claim right now. */
    claimable(pool: PublicKey, owner: PublicKey): Promise<bigint>;
    /**
     * The fee recipient's associated token account for a payment mint. Fees from
     * deposits and releases land here; create it (idempotently) before use.
     */
    feeAccount(paymentMint: PublicKey): Promise<PublicKey>;
    /** The most paused time one pool's deadline moves by (the program's MAX_PAUSE_CREDIT), in seconds. */
    static readonly MAX_PAUSE_CREDIT_SECONDS: number;
    /**
     * The fill deadline with the time PRIMARY has spent paused since the pool
     * was created added on, up to 30 days, the way the program counts it
     * (DESIGN 6.3a). Without `config` this is the stored deadline. Zero for
     * pools with no deadline.
     */
    static effectiveDeadline(pool: {
        fillDeadline: {
            toNumber(): number;
        };
        primaryPausedAtCreate?: {
            toNumber(): number;
        };
    }, config: {
        primaryPausedSeconds: {
            toNumber(): number;
        };
        primaryPausedSince: {
            toNumber(): number;
        };
        primaryPauseOpen: boolean;
    } | undefined, nowSeconds: number): number;
    /**
     * Pool state for display: funding, funded, or failed (refunds open). Pass
     * `config` so time sales spent paused is counted the way the program does.
     * A pool moved past Active with units unsold has failed too: it can never
     * sell out, and the program opens refunds at once.
     */
    static saleStatus(pool: {
        unitsInventory: {
            isZero(): boolean;
        };
        fillDeadline: {
            toNumber(): number;
        };
        primaryPausedAtCreate?: {
            toNumber(): number;
        };
        state?: object;
    }, nowSeconds: number, config?: Parameters<typeof ClientCore.effectiveDeadline>[1]): "funded" | "funding" | "failed";
}
