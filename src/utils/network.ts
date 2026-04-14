import { Networks } from '@stellar/stellar-sdk';

export function getNetworkPassphrase(networkName: 'TESTNET' | 'PUBLIC' | 'FUTURENET'): string {
  switch (networkName) {
    case 'TESTNET': return Networks.TESTNET;
    case 'PUBLIC': return Networks.PUBLIC;
    case 'FUTURENET': return Networks.FUTURENET;
    default: throw new Error("Unsupported network");
  }
}