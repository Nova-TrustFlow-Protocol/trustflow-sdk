# TrustFlow SDK API Reference

## `TrustFlowClient`
The primary entry point.
### Parameters
* `rpcUrl`: The Stellar RPC endpoint.
* `networkPassphrase`: Identifies the target network (`Networks.TESTNET` or `Networks.PUBLIC`).
* `contractId`: The StrKey of the deployed TrustFlow Escrow contract.
* `keypair` (Optional): Required only if invoking state-changing methods (like `fund` or `approve`).

## Error Handling Strategies
Soroban interactions can fail. The SDK will throw standard `Error` objects:
* **Unfunded Approval:** Calling `escrow.approve(id)` on an escrow in the `Initialized` state will result in a Soroban trapped execution error. The SDK catches the RPC failure and throws a JS Error. Ensure you poll the escrow state before allowing UI actions.
* **Unauthorized Access:** Calling `dispute.resolve` using a Keypair that does not match the designated Arbiter will be rejected by the contract's `arbiter.require_auth()` logic.