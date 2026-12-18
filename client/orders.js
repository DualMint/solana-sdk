/** Secondary market: listings, bids, fills, cancels. */
import { ASSOCIATED_TOKEN_PROGRAM_ID, TOKEN_2022_PROGRAM_ID, getAssociatedTokenAddressSync } from "@solana/spl-token";
import { SystemProgram } from "@solana/web3.js";
import { bn } from "./shared.js";
async function nextOrderId(client, pool, owner) {
    const position = await client.position(pool, owner);
    if (!position)
        throw new Error("Open a position in this pool first");
    return BigInt(position.nextOrderId.toString());
}
export const ordersMethods = {
    async placeListing(args) {
        const pool = await this.pool(args.pool);
        const orderId = await nextOrderId(this, args.pool, args.seller);
        const instruction = await this.program.methods
            .placeListing(bn(args.units), bn(args.price), bn(args.expiresAt))
            .accountsPartial({
            seller: args.seller,
            payer: args.payer ?? args.seller,
            config: this.pda.config(),
            pool: args.pool,
            paymentMintConfig: this.pda.paymentMint(pool.paymentMint),
            sellerPosition: this.pda.position(args.pool, args.seller),
            order: this.pda.order(args.pool, args.seller, orderId),
            unitMint: pool.unitMint,
            unitVault: pool.unitVault,
            sellerUnitAccount: this.unitAccount(args.pool, args.seller),
            unitTokenProgram: TOKEN_2022_PROGRAM_ID,
            systemProgram: SystemProgram.programId,
        })
            .instruction();
        return { instruction, orderId };
    },
    async placeBid(args) {
        const pool = await this.pool(args.pool);
        const orderId = await nextOrderId(this, args.pool, args.bidder);
        const paymentTokenProgram = await this.paymentTokenProgram(pool.paymentMint);
        const instruction = await this.program.methods
            .placeBid(bn(args.units), bn(args.price), bn(args.expiresAt))
            .accountsPartial({
            bidder: args.bidder,
            payer: args.payer ?? args.bidder,
            config: this.pda.config(),
            pool: args.pool,
            paymentMintConfig: this.pda.paymentMint(pool.paymentMint),
            bidderPosition: this.pda.position(args.pool, args.bidder),
            kycRecord: pool.kycRequired ? this.pda.kyc(args.bidder) : null,
            order: this.pda.order(args.pool, args.bidder, orderId),
            paymentMint: pool.paymentMint,
            bidderPaymentAccount: getAssociatedTokenAddressSync(pool.paymentMint, args.bidder, true, paymentTokenProgram),
            bidVault: pool.bidVault,
            paymentTokenProgram,
            systemProgram: SystemProgram.programId,
        })
            .instruction();
        return { instruction, orderId };
    },
    /** Buy from a sell order. `expectedPrice` must equal the order's price. */
    async fillListing(args) {
        const [pool, config, order] = await Promise.all([
            this.pool(args.pool),
            this.config(),
            this.order(args.pool, args.maker, args.orderId),
        ]);
        if (!order)
            throw new Error("Order not found");
        const paymentTokenProgram = await this.paymentTokenProgram(pool.paymentMint);
        const ata = (owner) => getAssociatedTokenAddressSync(pool.paymentMint, owner, true, paymentTokenProgram);
        return this.program.methods
            .fillListing(bn(args.units), bn(args.expectedPrice))
            .accountsPartial({
            taker: args.taker,
            payer: args.payer ?? args.taker,
            config: this.pda.config(),
            pool: args.pool,
            order: this.pda.order(args.pool, args.maker, args.orderId),
            maker: args.maker,
            rentPayer: order.rentPayer,
            makerPosition: this.pda.position(args.pool, args.maker),
            takerPosition: this.pda.position(args.pool, args.taker),
            kycRecord: pool.kycRequired ? this.pda.kyc(args.taker) : null,
            unitMint: pool.unitMint,
            unitVault: pool.unitVault,
            takerUnitAccount: this.unitAccount(args.pool, args.taker),
            paymentMint: pool.paymentMint,
            takerPaymentAccount: ata(args.taker),
            makerPaymentAccount: ata(args.maker),
            feeRecipient: config.feeRecipient,
            feeAccount: ata(config.feeRecipient),
            unitTokenProgram: TOKEN_2022_PROGRAM_ID,
            paymentTokenProgram,
            associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
            systemProgram: SystemProgram.programId,
        })
            .instruction();
    },
    /** Sell into a buy order. `expectedPrice` must equal the order's price. */
    async fillBid(args) {
        const [pool, config, order] = await Promise.all([
            this.pool(args.pool),
            this.config(),
            this.order(args.pool, args.maker, args.orderId),
        ]);
        if (!order)
            throw new Error("Order not found");
        const paymentTokenProgram = await this.paymentTokenProgram(pool.paymentMint);
        const ata = (owner) => getAssociatedTokenAddressSync(pool.paymentMint, owner, true, paymentTokenProgram);
        return this.program.methods
            .fillBid(bn(args.units), bn(args.expectedPrice))
            .accountsPartial({
            taker: args.taker,
            payer: args.payer ?? args.taker,
            config: this.pda.config(),
            pool: args.pool,
            order: this.pda.order(args.pool, args.maker, args.orderId),
            maker: args.maker,
            rentPayer: order.rentPayer,
            makerPosition: this.pda.position(args.pool, args.maker),
            takerPosition: this.pda.position(args.pool, args.taker),
            kycRecord: pool.kycRequired ? this.pda.kyc(args.maker) : null,
            unitMint: pool.unitMint,
            takerUnitAccount: this.unitAccount(args.pool, args.taker),
            makerUnitAccount: this.unitAccount(args.pool, args.maker),
            paymentMint: pool.paymentMint,
            bidVault: pool.bidVault,
            takerPaymentAccount: ata(args.taker),
            feeRecipient: config.feeRecipient,
            feeAccount: ata(config.feeRecipient),
            unitTokenProgram: TOKEN_2022_PROGRAM_ID,
            paymentTokenProgram,
            associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
            systemProgram: SystemProgram.programId,
        })
            .instruction();
    },
    /** The maker at any time, or anyone once the order has expired. */
    async cancelOrder(args) {
        const [pool, order] = await Promise.all([this.pool(args.pool), this.order(args.pool, args.maker, args.orderId)]);
        if (!order)
            throw new Error("Order not found");
        const common = {
            caller: args.caller,
            payer: args.payer ?? args.caller,
            maker: args.maker,
            rentPayer: order.rentPayer,
            pool: args.pool,
            order: this.pda.order(args.pool, args.maker, args.orderId),
            makerPosition: this.pda.position(args.pool, args.maker),
            associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
            systemProgram: SystemProgram.programId,
        };
        if ("ask" in order.side) {
            return this.program.methods
                .cancelListing()
                .accountsPartial({
                ...common,
                unitMint: pool.unitMint,
                unitVault: pool.unitVault,
                makerUnitAccount: this.unitAccount(args.pool, args.maker),
                unitTokenProgram: TOKEN_2022_PROGRAM_ID,
            })
                .instruction();
        }
        const paymentTokenProgram = await this.paymentTokenProgram(pool.paymentMint);
        return this.program.methods
            .cancelBid()
            .accountsPartial({
            ...common,
            paymentMint: pool.paymentMint,
            bidVault: pool.bidVault,
            makerPaymentAccount: getAssociatedTokenAddressSync(pool.paymentMint, args.maker, true, paymentTokenProgram),
            paymentTokenProgram,
        })
            .instruction();
    },
};
