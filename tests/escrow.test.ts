import { TrustFlowClient } from '../src/client';
import { Keypair, Networks } from '@stellar/stellar-sdk';

describe('EscrowModule', () => {
  it('should instantiate and link to the client', () => {
    const mockKeypair = Keypair.random();
    const client = new TrustFlowClient({
      rpcUrl: 'https://soroban-testnet.stellar.org:443',
      networkPassphrase: Networks.TESTNET,
      contractId: 'C...',
      keypair: mockKeypair
    });

    expect(client.escrow).toBeDefined();
    // In a real integration test, we would mock the RPC and test initialize()
  });
});