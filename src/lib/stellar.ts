import * as StellarSdk from 'stellar-sdk';

const server = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");

/**
 * Fetches the native XLM balance for a given public key.
 */
export async function fetchBalance(publicKey: string): Promise<string> {
    try {
        const account = await server.loadAccount(publicKey);
        const nativeBalance = account.balances.find((b) => b.asset_type === "native");
        return nativeBalance ? nativeBalance.balance : "0.00";
    } catch (e) {
        console.error("Error fetching balance:", e);
        throw new Error("Failed to fetch balance. Ensure account is funded on Testnet.");
    }
}

/**
 * Creates an unsigned payment transaction.
 */
export async function createPaymentTransaction(
    senderPublicKey: string, 
    receiverPublicKey: string, 
    amount: string
): Promise<StellarSdk.Transaction> {
    try {
        const sourceAccount = await server.loadAccount(senderPublicKey);
        
        const transaction = new StellarSdk.TransactionBuilder(sourceAccount, {
            fee: StellarSdk.BASE_FEE,
            networkPassphrase: StellarSdk.Networks.TESTNET,
        })
        .addOperation(StellarSdk.Operation.payment({
            destination: receiverPublicKey,
            asset: StellarSdk.Asset.native(),
            amount: amount
        }))
        .setTimeout(30)
        .build();
        
        return transaction;
    } catch (error) {
        console.error("Error building transaction:", error);
        throw error;
    }
}

/**
 * Submits a signed transaction to the Stellar network.
 */
export async function submitTransaction(signedTxXdr: string): Promise<any> {
    try {
        const transaction = StellarSdk.TransactionBuilder.fromXDR(signedTxXdr, StellarSdk.Networks.TESTNET);
        const response = await server.submitTransaction(transaction);
        return response;
    } catch (error) {
        console.error("Error submitting transaction:", error);
        throw error;
    }
}
