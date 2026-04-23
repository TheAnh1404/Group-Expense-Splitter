"use client";

import React, { useEffect, useState } from "react";
import { useStellarWallet } from "../hooks/useStellarWallet";
import { useExpenseContract } from "../hooks/useExpenseContract";
import { listenToContractEvents } from "../lib/stellar/events";
import WalletConnect from "../components/WalletConnect";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseDetails from "../components/ExpenseDetails";
import TransactionToast from "../components/TransactionToast";
import styles from "./page.module.css";

export default function Home() {
  const walletHook = useStellarWallet();
  const contractHook = useExpenseContract();
  
  // State for expense IDs, initialized later from localStorage
  const [expenseIds, setExpenseIds] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("smartsplit_expenses");
    if (saved) {
      try {
        setExpenseIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved expenses", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever expenseIds changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("smartsplit_expenses", JSON.stringify(expenseIds));
    }
  }, [expenseIds, isLoaded]);

  const handleExpenseCreated = (id: number) => {
    setExpenseIds(prev => {
      const newList = [id, ...prev.filter(x => x !== id)];
      return newList;
    });
  };

  const handleRemoveExpense = (id: number) => {
    setExpenseIds(prev => prev.filter(x => x !== id));
  };

  useEffect(() => {
    // Listen to real-time events
    const unsubscribe = listenToContractEvents((event) => {
      // Very basic event handling example
      console.log("New contract event:", event);
      if (event.type === "contract" && event.topic[0] === "create") {
        setExpenseIds((prev) => {
          const newId = Number(event.topic[1]);
          return [newId, ...prev.filter(x => x !== newId)];
        });
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>
        
        <div className={styles.headerCard}>
          <div>
            <h1 className={styles.brandTitle}>SmartSplit</h1>
            <p className={styles.brandSubtitle}>Stellar Testnet & Soroban</p>
          </div>
          <WalletConnect walletHook={walletHook} />
        </div>

        {walletHook.address ? (
          <div className={styles.mainGrid}>
            <div>
              <ExpenseForm 
                walletAddress={walletHook.address!}
                signTx={walletHook.signTx}
                contractHook={contractHook} 
                onExpenseCreated={handleExpenseCreated}
              />
            </div>
            
            <div className={styles.expenseListSection}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 className={styles.sectionTitle}>Your Expenses</h2>
                {expenseIds.length > 0 && (
                  <button onClick={() => setExpenseIds([])} style={{ background: 'none', border: 'none', color: 'var(--error)', cursor: 'pointer', fontSize: '0.875rem' }}>
                    Clear All
                  </button>
                )}
              </div>
              
              {expenseIds.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem', backgroundColor: 'var(--surface-container-lowest)', borderRadius: '1rem', border: '1px dashed var(--outline)', color: 'var(--on-surface-variant)' }}>
                  <p>You haven't created any expenses yet.</p>
                  <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>Create one above and it will appear here.</p>
                </div>
              ) : (
                expenseIds.map(id => (
                  <ExpenseDetails
                    key={id}
                    expenseId={id}
                    walletAddress={walletHook.address!}
                    signTx={walletHook.signTx}
                    contractHook={contractHook}
                    onRemove={handleRemoveExpense}
                  />
                ))
              )}
            </div>
          </div>
        ) : (
          <div className={styles.emptyState}>
            <span className={`material-symbols-outlined ${styles.emptyIcon}`}>account_balance_wallet</span>
            <h2 className={styles.emptyTitle}>Connect your wallet to get started</h2>
            <p className={styles.emptySubtitle}>SmartSplit requires a Stellar wallet to manage and pay expenses directly on-chain via Soroban smart contracts.</p>
          </div>
        )}

      </div>

      <TransactionToast 
        status={contractHook.txStatus}
        hash={contractHook.txHash}
        onClose={() => contractHook.setTxStatus("idle")}
      />
    </div>
  );
}
