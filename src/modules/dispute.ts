import { Contract, nativeToScVal, TransactionBuilder, Account } from '@stellar/stellar-sdk';
import { TrustFlowClient } from '../client';

export class DisputeModule {
private client: TrustFlowClient;

constructor(client: TrustFlowClient) {
    this.client = client;
  }

  /**
   * Raises a dispute, locking the escrow. Can be called by Buyer or Seller.
   */
  public async raise(escrowId: number, reason: string): Promise<string> {
    const signer = this.client.requireSigner();
    const contract = new Contract(this.client.contractId);

    const call = contract.call(
      'raise_dispute',
      nativeToScVal(signer.publicKey(), { type: 'address' }),
      nativeToScVal(escrowId, { type: 'u64' }),
      nativeToScVal(reason, { type: 'string' })
    );

    // TODO: Create a webhook utility for Arbiter notifications
    return this.buildAndSubmit(call, signer);
  }

  /**
   * Arbiter resolves the dispute.
   * @param awardToSeller true to force payment to seller, false to refund buyer.
   */
  public async resolve(escrowId: number, awardToSeller: boolean): Promise<string> {
    const signer = this.client.requireSigner();
    const contract = new Contract(this.client.contractId);

    const call = contract.call(
      'resolve_dispute',
      nativeToScVal(signer.publicKey(), { type: 'address' }),
      nativeToScVal(escrowId, { type: 'u64' }),
      nativeToScVal(awardToSeller, { type: 'bool' })
    );

    return this.buildAndSubmit(call, signer);
  }

  private async buildAndSubmit(operation: any, signer: any): Promise<string> {
    const sourceAccount = new Account(signer.publicKey(), "0");
    const tx = new TransactionBuilder(sourceAccount, {
      fee: "1000",
      networkPassphrase: this.client.networkPassphrase,
    })
    .addOperation(operation)
    .setTimeout(30)
    .build();

    tx.sign(signer);
    const response = await this.client.rpcServer.sendTransaction(tx);
    return response.hash;
  }
}