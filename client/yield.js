/** Yield: deposits and claims. */
import { ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddressSync } from "@solana/spl-token";
import { SystemProgram } from "@solana/web3.js";
import { bn } from "./shared.js";
export const yieldMethods = {
    /** `amount` is gross cash flow; the pool's processing fee comes off it. */
    async depositYield(args) {
        const { paymentMint } = await this.pool(args.pool);
        return this.program.methods
            .depositYield(bn(args.amount))
            .accountsPartial({
            distributor: args.distributor,
            config: this.pda.config(),
            pool: args.pool,
            paymentMint,
            distributorPaymentAccount: await this.paymentAccount(paymentMint, args.distributor),
            yieldVault: this.pda.yieldVault(args.pool),
            feeAccount: await this.feeAccount(paymentMint),
            paymentTokenProgram: await this.paymentTokenProgram(paymentMint),
        })
            .instruction();
    },
    /**
     * Pays a position's yield to its owner's own token account.
     * With `payer` set to someone else this is `claim_for`: anyone can push a
     * holder's payout, and it can only land in the holder's account.
     */
    async claim(args) {
        const pool = await this.pool(args.pool);
        const paymentTokenProgram = await this.paymentTokenProgram(pool.paymentMint);
        const payer = args.payer ?? args.owner;
        const accounts = {
            payer,
            owner: args.owner,
            pool: args.pool,
            position: this.pda.position(args.pool, args.owner),
            paymentMint: pool.paymentMint,
            yieldVault: pool.yieldVault,
            ownerPaymentAccount: getAssociatedTokenAddressSync(pool.paymentMint, args.owner, true, paymentTokenProgram),
            paymentTokenProgram,
            associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
            systemProgram: SystemProgram.programId,
        };
        return payer.equals(args.owner)
            ? this.program.methods.claim().accountsPartial(accounts).instruction()
            : this.program.methods.claimFor().accountsPartial(accounts).instruction();
    },
};
