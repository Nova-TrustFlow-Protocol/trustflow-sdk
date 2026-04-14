import { TrustFlowClient } from '../src/client';
import { Networks } from '@stellar/stellar-sdk';

describe('TrustFlowClient', () => {
  it('should initialize successfully with correct parameters', () => {
    const client = new TrustFlowClient({
      rpcUrl: 'https://soroban-testnet.stellar.org:443',
      networkPassphrase: Networks.TESTNET,
      contractId: 'C...'
    });

    expect(client.rpcServer).toBeDefined();
    expect(client.escrow).toBeDefined();
    expect(client.dispute).toBeDefined();
  });

  it('should enforce signer requirement for write operations', () => {
    const readOnlyClient = new TrustFlowClient({
      rpcUrl: 'https://soroban-testnet.stellar.org',
      networkPassphrase: Networks.TESTNET,
      contractId: 'C...'
    });

    expect(() => readOnlyClient.requireSigner()).toThrow();
  });
});