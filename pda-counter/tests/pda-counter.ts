import * as anchor from '@coral-xyz/anchor';
import { Program } from '@coral-xyz/anchor';
import { expect } from 'chai';

describe('pda-counter', () => {
  const provider = anchor.AnchorProvider.env();

  anchor.setProvider(provider);

  const program =
    anchor.workspace.pdaCounter as Program<any>;

  const user = provider.wallet.publicKey;

  const [counterPda] =
    anchor.web3.PublicKey.findProgramAddressSync(
      [
        Buffer.from('counter'),
        user.toBuffer(),
      ],
      program.programId
    );

  it('Initialize Counter', async () => {
    await program.methods
      .initialize()
      .accountsStrict({
        counter: counterPda,
        user,
        systemProgram:
          anchor.web3.SystemProgram.programId,
      })
      .rpc();

    const account = await (
      program.account as any
    ).counter.fetch(counterPda);

    console.log(
      'Count after initialize:',
      account.count.toString()
    );

    expect(Number(account.count)).to.equal(0);
  });

  it('Increment Counter', async () => {
    await program.methods
      .increment()
      .accountsStrict({
        counter: counterPda,
        user,
      })
      .rpc();

    const account = await (
      program.account as any
    ).counter.fetch(counterPda);

    console.log(
      'Count after increment:',
      account.count.toString()
    );

    expect(Number(account.count)).to.equal(1);
  });

  it('Decrement Counter', async () => {
    await program.methods
      .decrement()
      .accountsStrict({
        counter: counterPda,
        user,
      })
      .rpc();

    const account = await (
      program.account as any
    ).counter.fetch(counterPda);

    console.log(
      'Count after decrement:',
      account.count.toString()
    );

    expect(Number(account.count)).to.equal(0);
  });

  it('Reset Counter', async () => {
    await program.methods
      .increment()
      .accountsStrict({
        counter: counterPda,
        user,
      })
      .rpc();

    await program.methods
      .increment()
      .accountsStrict({
        counter: counterPda,
        user,
      })
      .rpc();

    let account = await (
      program.account as any
    ).counter.fetch(counterPda);

    console.log(
      'Before reset:',
      account.count.toString()
    );

    expect(Number(account.count)).to.equal(2);

    await program.methods
      .reset()
      .accountsStrict({
        counter: counterPda,
        user,
      })
      .rpc();

    account = await (
      program.account as any
    ).counter.fetch(counterPda);

    console.log(
      'After reset:',
      account.count.toString()
    );

    expect(Number(account.count)).to.equal(0);
  });
});