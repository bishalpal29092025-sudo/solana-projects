use anchor_lang::prelude::*;

declare_id!("GCzyTnGPTGosimFVfg9fz3Pv8kPt84HfkEfphkZ2cUP6");

#[program]
pub mod hello_solana {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
