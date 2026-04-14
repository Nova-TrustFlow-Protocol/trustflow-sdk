import { Contract, nativeToScVal, TransactionBuilder, Account } from '@stellar/stellar-sdk';
import { TrustFlowClient } from '../client';

export class EscrowModule {
private client: TrustFlowClient;

constructor(client: TrustFlowClient) {
    this.client = client;
  }

  /**
   * Initializes a new milestone-based escrow agreement.
   */
  public async initialize(seller: string, arbiter: string, token: string, amount: number): Promise<string> {
    const signer = this.client.requireSigner();
    const contract = new Contract(this.client.contractId);

    const call = contract.call(
      'initialize_escrow',
      nativeToScVal(signer.publicKey(), { type: 'address' }),
      nativeToScVal(seller, { type: 'address' }),
      nativeToScVal(arbiter, { type: 'address' }),
      nativeToScVal(token, { type: 'address' }),
      nativeToScVal(amount, { type: 'i128' })
    );

    // TODO: Implement transaction simulation endpoint before submitting
    return this.buildAndSubmit(call, signer);
  }

  /**
   * Buyer deposits funds into the initialized escrow.
   */
  public async fund(escrowId: number): Promise<string> {
    const signer = this.client.requireSigner();
    const contract = new Contract(this.client.contractId);

    const call = contract.call('fund_escrow', nativeToScVal(escrowId, { type: 'u64' }));
    return this.buildAndSubmit(call, signer);
  }

  /**
   * Buyer approves the milestone, releasing funds to the Seller.
   */
  public async approve(escrowId: number): Promise<string> {
    const signer = this.client.requireSigner();
    const contract = new Contract(this.client.contractId);

    const call = contract.call('approve_release', nativeToScVal(escrowId, { type: 'u64' }));
    return this.buildAndSubmit(call, signer);
  }

  private async buildAndSubmit(operation: any, signer: any): Promise<string> {
    // Note: Fetch actual sequence number in production
    const sourceAccount = new Account(signer.publicKey(), "0");

    const tx = new TransactionBuilder(sourceAccount, {
      fee: "1000",
      networkPassphrase: this.client.networkPassphrase,
    })
    .addOperation(operation)
    .setTimeout(30)
    .build();

    tx.sign(signer);

    try {
      const response = await this.client.rpcServer.sendTransaction(tx);
      return response.hash;
    } catch (error) {
      throw new Error(`Transaction failed: ${error}`);
    }
  }
}