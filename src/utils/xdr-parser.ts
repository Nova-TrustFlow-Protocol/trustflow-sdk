import { xdr, scValToNative } from '@stellar/stellar-sdk';

/**
* Intercepts raw XDR responses from the RPC and decodes them into standard TS types.
* Vital for reading the complex EscrowState struct returned by the contract.
*/
export function parseSorobanResult(resultXdr: string): any {
  if (!resultXdr) return null;

  try {
    const parsedXdr = xdr.ScVal.fromXDR(resultXdr, 'base64');
    return scValToNative(parsedXdr);
  } catch (error) {
    console.error("Failed to parse Soroban XDR result:", error);
    throw new Error("XDR Parsing failed. Invalid contract response format.");
  }
}