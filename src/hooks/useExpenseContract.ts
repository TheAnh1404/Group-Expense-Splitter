import { useState, useCallback, useMemo } from "react";
import { rpc, TransactionBuilder, Contract, xdr, Address, scValToNative, nativeToScVal, Keypair, Account } from "@stellar/stellar-sdk";
import { SOROBAN_RPC_URL, NETWORK_PASSPHRASE, CONTRACT_ID, TOKEN_ID } from "../lib/stellar/config";
import type { Expense, TxStatus } from "../types";
import { useStellarWallet } from "./useStellarWallet";

export function useExpenseContract() {
  const [txStatus, setTxStatus] = useState<TxStatus>("idle");
  const [txHash, setTxHash] = useState<string | null>(null);
  
  const server = useMemo(() => new rpc.Server(SOROBAN_RPC_URL), []);

  const submitTransaction = async (
    walletAddress: string,
    signTx: (xdr: string) => Promise<string>,
    operation: xdr.Operation
  ) => {
    try {
      setTxStatus("pending");
      
      const account = await server.getAccount(walletAddress);
      const tx = new TransactionBuilder(account, {
        fee: "100", // Basic fee, will be simulated
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(operation)
        .setTimeout(30)
        .build();

      // Simulate the transaction to calculate resource limits and fees
      const simulatedTx = await server.simulateTransaction(tx);
      if (!rpc.Api.isSimulationSuccess(simulatedTx)) {
        throw new Error("Transaction simulation failed: " + JSON.stringify(simulatedTx.error));
      }

      // Assemble the transaction with simulation data
      const assembledTx = rpc.assembleTransaction(tx, simulatedTx);
      
      // Sign using the wallet
      const signedXDR = await signTx(assembledTx.build().toXDR());
      
      // Submit the transaction
      const response = await server.sendTransaction(TransactionBuilder.fromXDR(signedXDR, NETWORK_PASSPHRASE) as any);
      
      if (response.status === "ERROR") {
        throw new Error("Submit failed");
      }

      setTxHash(response.hash);
      
      // Wait for confirmation
      let getTxResponse = await server.getTransaction(response.hash);
      while (getTxResponse.status === "NOT_FOUND") {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        getTxResponse = await server.getTransaction(response.hash);
      }

      if (getTxResponse.status === "SUCCESS") {
        setTxStatus("success");
      } else {
        setTxStatus("failed");
      }
      return getTxResponse;
    } catch (e: any) {
      console.warn("Transaction submission failed:", e?.message || e);
      setTxStatus("failed");
      throw e;
    }
  };

  const createExpense = async (
    walletAddress: string,
    signTx: (xdr: string) => Promise<string>,
    id: number,
    totalAmount: number,
    participants: string[]
  ) => {
    if (!CONTRACT_ID || CONTRACT_ID.length !== 56) {
      alert("Smart contract is not deployed yet. The app is running in UI-only demo mode.\nPlease deploy the contract and update CONTRACT_ID in src/lib/stellar/config.ts.");
      setTxStatus("failed");
      return;
    }

    const contract = new Contract(CONTRACT_ID);
    const operation = contract.call(
      "create_expense",
      nativeToScVal(id, { type: "u64" }),
      nativeToScVal(totalAmount, { type: "i128" }),
      new Address(TOKEN_ID).toScVal(),
      new Address(walletAddress).toScVal(),
      nativeToScVal(participants.map(p => new Address(p)), { type: "vec" })
    );

    await submitTransaction(walletAddress, signTx, operation);
  };

  const payExpense = async (
    walletAddress: string,
    signTx: (xdr: string) => Promise<string>,
    id: number
  ) => {
    if (!CONTRACT_ID || CONTRACT_ID.length !== 56) {
      alert("Smart contract is not deployed yet.");
      setTxStatus("failed");
      return;
    }

    const contract = new Contract(CONTRACT_ID);
    const operation = contract.call(
      "pay_expense",
      nativeToScVal(id, { type: "u64" }),
      new Address(walletAddress).toScVal()
    );

    await submitTransaction(walletAddress, signTx, operation);
  };

  const getExpense = useCallback(async (id: number): Promise<Expense | null> => {
    try {
      if (!CONTRACT_ID || CONTRACT_ID.length !== 56) return null;
      
      const contract = new Contract(CONTRACT_ID);
      const operation = contract.call("get_expense", nativeToScVal(id, { type: "u64" }));
      
      // We need a valid stellar address format to simulate a read-only query
      const randomAccount = Keypair.random().publicKey();
      const account = await server.getAccount(randomAccount).catch(() => new Account(randomAccount, "1")); 
      
      const tx = new TransactionBuilder(account, { fee: "100", networkPassphrase: NETWORK_PASSPHRASE })
        .addOperation(operation)
        .setTimeout(30)
        .build();
        
      const simulatedTx = await server.simulateTransaction(tx);
      if (rpc.Api.isSimulationSuccess(simulatedTx) && simulatedTx.result) {
        const resultVal = simulatedTx.result.retval;
        // The contract returns an Expense struct
        const native = scValToNative(resultVal);
        return {
          id: String(id),
          creator: native.creator,
          totalAmount: String(native.total_amount),
          token: native.token,
          participants: native.participants,
          paidStatus: Object.fromEntries(native.paid_status) as Record<string, boolean>,
        };
      }
      return null;
    } catch (e: any) {
      console.warn("Failed to fetch expense", e?.message || e);
      return null;
    }
  }, [server]);

  return {
    createExpense,
    payExpense,
    getExpense,
    txStatus,
    txHash,
    setTxStatus,
  };
}
