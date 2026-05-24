import * as anchor from '@coral-xyz/anchor';
import { Program } from '@coral-xyz/anchor';
import { expect } from 'chai';

describe('counter', () => {
  const provider = anchor.AnchorProvider.env();

  anchor.setProvider(provider);

  const program = anchor.workspace.counter as Program<any>;

  const counter = anchor.web3.Keypair.generate();

  it('Initialize Counter', async () => {
    await program.methods
      .initialize()
      .accountsStrict({
        counter: counter.publicKey,
        user: provider.wallet.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .signers([counter])
      .rpc();

    const account = await (
      program.account as any
    ).counter.fetch(counter.publicKey);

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
        counter: counter.publicKey,
      })
      .rpc();

    const account = await (
      program.account as any
    ).counter.fetch(counter.publicKey);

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
        counter: counter.publicKey,
      })
      .rpc();

    const account = await (
      program.account as any
    ).counter.fetch(counter.publicKey);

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
        counter: counter.publicKey,
      })
      .rpc();

    await program.methods
      .increment()
      .accountsStrict({
        counter: counter.publicKey,
      })
      .rpc();

    let account = await (
      program.account as any
    ).counter.fetch(counter.publicKey);

    console.log(
      'Before reset:',
      account.count.toString()
    );

    expect(Number(account.count)).to.equal(2);

    await program.methods
      .reset()
      .accountsStrict({
        counter: counter.publicKey,
      })
      .rpc();

    account = await (
      program.account as any
    ).counter.fetch(counter.publicKey);

    console.log(
      'After reset:',
      account.count.toString()
    );

    expect(Number(account.count)).to.equal(0);
  });
});