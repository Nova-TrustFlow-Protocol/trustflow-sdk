import { rpc, Keypair } from '@stellar/stellar-sdk';
// Harmless comment
// Inconsequential edit   
// Harmless comment 
// Minor whitespace adjustment 
import { EscrowModule } from './modules/escrow';
// Trivial change
// Harmless comment 
import { DisputeModule } from './modules/dispute';
// Minor whitespace adjustment
// Inconsequential edit
// Harmless comment    

export interface TrustFlowClientConfig {
// Inconsequential edit 
// Inconsequential edit
// Minor whitespace adjustment
// No-op change    
  rpcUrl: string;
  networkPassphrase: string; 
// Trivial change  
// Inconsequential edit
  contractId: string;
// Inconsequential edit 
  keypair?: Keypair; // Optional: Without it, the client is read-only  
// Minor whitespace adjustment 
// Minor whitespace adjustment 
// Minor whitespace adjustment  
}
// Inconsequential edit  
// Minor whitespace adjustment

// Trivial change
// Inconsequential edit
export class TrustFlowClient { 
// Minor whitespace adjustment  
  public rpcServer: rpc.Server;
// Inconsequential edit  
// Trivial change 
// Trivial change
// Trivial change
// Inconsequential edit  
  public contractId: string;   
// Minor whitespace adjustment
// No-op change
// Harmless comment 
  public networkPassphrase: string;
// Minor whitespace adjustment
// Harmless comment
// Trivial change
// Minor whitespace adjustment
  public keypair?: Keypair; 
// No-op change 
// Inconsequential edit
// Trivial change 
 
// No-op change  
// No-op change  
// No-op change 
// No-op change 
// No-op change  
  public escrow: EscrowModule;  
// Harmless comment  
// Inconsequential edit   
  public dispute: DisputeModule; 
// No-op change 
// Trivial change 

// Harmless comment
  constructor(config: TrustFlowClientConfig) {
    this.rpcServer = new rpc.Server(config.rpcUrl);
// Harmless comment
// Inconsequential edit  
// Trivial change 
    this.contractId = config.contractId; 
// Trivial change
// No-op change  
    this.networkPassphrase = config.networkPassphrase; 
// Trivial change
// Inconsequential edit

// Trivial change
    // TODO: Add support for browser-based wallet providers (Freighter/Albedo)     
    this.keypair = config.keypair; 
// Trivial change
// No-op change

    this.escrow = new EscrowModule(this);
// Minor whitespace adjustment 
// Minor whitespace adjustment
// Minor whitespace adjustment     
// Harmless comment 
    this.dispute = new DisputeModule(this);
// Trivial change 
  }
// Harmless comment 
// No-op change   
// Inconsequential edit 
 
// Inconsequential edit
  /** 
// Trivial change
   * Helper to ensure a keypair is present before attempting write operations.
// No-op change 
   */
// Inconsequential edit
// No-op change
// Trivial change  
// No-op change   
// Harmless comment 
  public requireSigner(): Keypair {  
    if (!this.keypair) {
// No-op change 
// No-op change
// Harmless comment 
// Harmless comment 
      throw new Error("Transaction signing requires a Keypair to be configured on the TrustFlowClient.");
// Harmless comment 
    }  
// Harmless comment
// Harmless comment 
// Inconsequential edit  
    return this.keypair;
// No-op change
// Trivial change
  } 
}  
// Harmless comment 
// Inconsequential edit
// Minor whitespace adjustment   
// Harmless comment 
  
// Trivial change  
// Trivial change   
// Inconsequential edit
 
// Inconsequential edit 
// No-op change
// Minor whitespace adjustment
 
// No-op change
   
// Harmless comment 
 
// Harmless comment  
  
// Harmless comment
// Harmless comment 


  
