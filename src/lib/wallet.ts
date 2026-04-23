import {
    isConnected as isFreighterConnected,
    requestAccess,
    signTransaction as signFreighterTransaction
} from '@stellar/freighter-api';

/**
 * Checks if the Freighter wallet is installed and connected.
 */
export async function isWalletConnected(): Promise<boolean> {
    if (typeof window !== "undefined") {
        const { isConnected } = await isFreighterConnected();
        return isConnected;
    }
    return false;
}

/**
 * Prompts the user to connect their Freighter wallet.
 * Returns the public key if successful.
 */
export async function connectWallet(): Promise<string> {
    try {
        const { address, error } = await requestAccess();
        if (error) {
            throw new Error(error.toString());
        }
        return address;
    } catch (e) {
        console.error("Error connecting wallet:", e);
        throw e;
    }
}

/**
 * Requests the user to sign a transaction using Freighter.
 * Returns the signed transaction XDR string.
 */
export async function signTransactionWithWallet(transactionXdr: string, network: string = "TESTNET"): Promise<string> {
    try {
        const { signedTxXdr, error } = await signFreighterTransaction(transactionXdr, {
            networkPassphrase: network,
        });
        if (error) {
            throw new Error(error.toString());
        }
        return signedTxXdr;
    } catch (e) {
        console.error("Error signing transaction:", e);
        throw e;
    }
}
