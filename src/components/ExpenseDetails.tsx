"use client";

import React, { useEffect, useState } from "react";
import { useExpenseContract } from "../hooks/useExpenseContract";
import type { Expense } from "../types";
import styles from "./ExpenseDetails.module.css";

export default function ExpenseDetails({
  expenseId,
  walletAddress,
  signTx,
  contractHook,
  onRemove,
}: {
  expenseId: number;
  walletAddress: string;
  signTx: (xdr: string) => Promise<string>;
  contractHook: ReturnType<typeof useExpenseContract>;
  onRemove?: (id: number) => void;
}) {
  const [expense, setExpense] = useState<Expense | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const { getExpense, payExpense, txStatus } = contractHook;

  useEffect(() => {
    async function fetchDetails() {
      setIsLoading(true);
      const details = await getExpense(expenseId);
      if (details) {
        setExpense(details);
        setIsNotFound(false);
      } else {
        setIsNotFound(true);
      }
      setIsLoading(false);
    }
    fetchDetails();
  }, [expenseId, getExpense, txStatus]); // Re-fetch on status change

  if (isLoading) return <div className={styles.loading}>Loading expense #{expenseId}...</div>;
  
  if (isNotFound) return (
    <div className={styles.card}>
      <div className={styles.headerRow}>
        <h3 className={styles.title}>Expense #{expenseId}</h3>
        {onRemove && (
          <button onClick={() => onRemove(expenseId)} className={styles.removeBtn} title="Remove from list">✕</button>
        )}
      </div>
      <p className={styles.notFound}>Expense not found on network.</p>
    </div>
  );

  if (!expense) return null;

  const totalAmountStr = (Number(expense.totalAmount) / 10000000).toFixed(2);
  const amountPerPerson = (Number(expense.totalAmount) / expense.participants.length / 10000000).toFixed(2);

  return (
    <div className={styles.card}>
      <div className={styles.headerRow}>
        <h3 className={styles.title}>Expense #{expense.id}</h3>
        {onRemove && (
          <button onClick={() => onRemove(expenseId)} className={styles.removeBtn} title="Remove from list">✕</button>
        )}
      </div>
      <p className={styles.total}>Total: {totalAmountStr} Tokens</p>
      
      <div className={styles.list}>
        {expense.participants.map((p) => {
          const isPaid = expense.paidStatus[p];
          const isCurrentUser = p === walletAddress;
          
          return (
            <div key={p} className={styles.participantRow}>
              <div className={styles.participantInfo}>
                <span className={styles.address}>{p.slice(0, 6)}...{p.slice(-4)} {isCurrentUser && "(You)"}</span>
                <span className={styles.amount}>{amountPerPerson} Tokens</span>
              </div>
              
              {isPaid ? (
                <span className={styles.badgePaid}>PAID</span>
              ) : (
                isCurrentUser ? (
                  <button
                    onClick={() => payExpense(walletAddress, signTx, expenseId)}
                    disabled={txStatus === "pending"}
                    className={styles.payBtn}
                  >
                    {txStatus === "pending" ? "Paying..." : "Pay Now"}
                  </button>
                ) : (
                  <span className={styles.badgePending}>PENDING</span>
                )
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
