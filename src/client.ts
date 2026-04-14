import { rpc, Keypair } from '@stellar/stellar-sdk';
import { EscrowModule } from './modules/escrow';
import { DisputeModule } from './modules/dispute';

export interface TrustFlowClientConfig {
rpcUrl: string;
networkPassphrase: string;
contractId: string;
keypair?: Keypair; // Optional: Without it, the client is read-only
}

export class TrustFlowClient {
public rpcServer: rpc.Server;
public contractId: string;
public networkPassphrase: string;
public keypair?: Keypair;

public escrow: EscrowModule;
public dispute: DisputeModule;

constructor(config: TrustFlowClientConfig) {
    this.rpcServer = new rpc.Server(config.rpcUrl);
    this.contractId = config.contractId;
    this.networkPassphrase = config.networkPassphrase;

    // TODO: Add support for browser-based wallet providers (Freighter/Albedo)
    this.keypair = config.keypair;

    this.escrow = new EscrowModule(this);
    this.dispute = new DisputeModule(this);
  }

  /**
   * Helper to ensure a keypair is present before attempting write operations.
   */
  public requireSigner(): Keypair {
    if (!this.keypair) {
      throw new Error("Transaction signing requires a Keypair to be configured on the TrustFlowClient.");
    }
    return this.keypair;
  }
}