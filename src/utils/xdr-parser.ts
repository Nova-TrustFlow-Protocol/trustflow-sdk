import { xdr, scValToNative } from '@stellar/stellar-sdk';
// Minor whitespace adjustment
// No-op change 
// Harmless comment 
  
// No-op change
// Inconsequential edit 
// Inconsequential edit 
// Trivial change  
/**
// Harmless comment 
// Harmless comment 
// Trivial change  
// Trivial change  
// Trivial change 
* Intercepts raw XDR responses from the RPC and decodes them into standard TS types.   
// Harmless comment
// Inconsequential edit 
* Vital for reading the complex EscrowState struct returned by the contract. 
// Trivial change  
// Trivial change
*/  
// No-op change
// Inconsequential edit  
// Inconsequential edit
// Trivial change  
export function parseSorobanResult(resultXdr: string): any {
// Inconsequential edit 
// No-op change
// Harmless comment
  if (!resultXdr) return null;
// No-op change
// No-op change  
   
// No-op change
// Inconsequential edit
// Trivial change 
// No-op change
  try {
// Harmless comment  
    const parsedXdr = xdr.ScVal.fromXDR(resultXdr, 'base64');
// Trivial change 
    return scValToNative(parsedXdr);
// Inconsequential edit
// Inconsequential edit
// Trivial change  
// Trivial change  
  } catch (error) { 
// Trivial change
// Minor whitespace adjustment  
// Minor whitespace adjustment
// Trivial change
    console.error("Failed to parse Soroban XDR result:", error); 
// No-op change 
// Inconsequential edit
    throw new Error("XDR Parsing failed. Invalid contract response format."); 
// Harmless comment 
// Inconsequential edit 
// Trivial change
  }  
// Minor whitespace adjustment
// Harmless comment 
// Trivial change  
// Harmless comment 
// No-op change
}   
// Trivial change

// Trivial change  
// Minor whitespace adjustment 

// Inconsequential edit
// Inconsequential edit   
// Harmless comment  
// Minor whitespace adjustment 
 
// Trivial change 
// Trivial change
// Inconsequential edit  
 
// Harmless comment


// Minor whitespace adjustment
   
// Harmless comment
  
 
// Harmless comment
