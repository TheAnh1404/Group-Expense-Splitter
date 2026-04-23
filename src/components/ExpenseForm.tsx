"use client";

import React, { useState } from "react";
import { useExpenseContract } from "../hooks/useExpenseContract";
import { Keypair } from "@stellar/stellar-sdk";
import styles from "./ExpenseForm.module.css";

/**
 * Generates a random Stellar Testnet-compatible public key.
 * Uses the Stellar SDK's Keypair.random() for cryptographically valid addresses.
 */
function generateRandomAddress(): string {
  return Keypair.random().publicKey();
}

export default function ExpenseForm({
  walletAddress,
  signTx,
  contractHook,
  onExpenseCreated,
}: {
  walletAddress: string;
  signTx: (xdr: string) => Promise<string>;
  contractHook: ReturnType<typeof useExpenseContract>;
  onExpenseCreated?: (id: number) => void;
}) {
  const [total, setTotal] = useState("");
  const [participants, setParticipants] = useState<string[]>([""]);

  const { createExpense, txStatus } = contractHook;

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletAddress) return;
    try {
      const expenseId = Math.floor(Math.random() * 1000000);
      const amount = parseInt(total, 10) * 10000000;
      await createExpense(walletAddress, signTx, expenseId, amount, participants.filter(p => p.trim() !== ""));
      onExpenseCreated?.(expenseId);
      // Reset form
      setTotal("");
      setParticipants([""]);
    } catch (e: any) {
      console.warn("Error creating expense:", e?.message || e);
    }
  };

  const handleGenerateAddress = (index: number) => {
    const newP = [...participants];
    newP[index] = generateRandomAddress();
    setParticipants(newP);
  };

  return (
    <form onSubmit={handleCreate} className={styles.card}>
      <h2 className={styles.title}>
        <span className="material-symbols-outlined" style={{ fontSize: '1.5rem', verticalAlign: 'middle', marginRight: '0.5rem' }}>receipt_long</span>
        Create New Expense
      </h2>
      
      <div className={styles.field}>
        <label className={styles.label}>Total Amount (Testnet Token)</label>
        <div className={styles.amountInputWrapper}>
          <span className={styles.amountPrefix}>XLM</span>
          <input
            type="number"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            className={`${styles.input} ${styles.amountInput}`}
            placeholder="0.00"
            min="0"
            step="any"
            required
          />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Participants (Stellar Addresses)</label>
        {participants.map((p, i) => (
          <div key={i} className={styles.participantRow}>
            <input
              type="text"
              value={p}
              onChange={(e) => {
                const newP = [...participants];
                newP[i] = e.target.value;
                setParticipants(newP);
              }}
              className={`${styles.input} ${styles.inputMono}`}
              placeholder="G..."
              required
            />
            <button
              type="button"
              onClick={() => handleGenerateAddress(i)}
              className={styles.generateBtn}
              title="Generate random Stellar address"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>casino</span>
            </button>
            {participants.length > 1 && (
              <button
                type="button"
                onClick={() => setParticipants(participants.filter((_, idx) => idx !== i))}
                className={styles.removeBtn}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>close</span>
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => setParticipants([...participants, ""])}
          className={styles.addBtn}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle' }}>person_add</span>
          {' '}Add Participant
        </button>
      </div>

      {participants.filter(p => p.trim() !== "").length > 0 && total && (
        <div className={styles.splitPreview}>
          <span className="material-symbols-outlined" style={{ fontSize: '18px', color: 'var(--secondary)' }}>calculate</span>
          <span>
            Each pays: <strong>{(parseFloat(total) / (participants.filter(p => p.trim() !== "").length + 1)).toFixed(2)} XLM</strong>
            {' '}({participants.filter(p => p.trim() !== "").length + 1} people)
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={txStatus === "pending" || !walletAddress}
        className={styles.submitBtn}
      >
        {txStatus === "pending" ? (
          <>
            <span className={styles.spinner}></span>
            Creating on-chain...
          </>
        ) : (
          <>
            <span className="material-symbols-outlined" style={{ fontSize: '20px', verticalAlign: 'middle' }}>call_split</span>
            {' '}Split Expense
          </>
        )}
      </button>
    </form>
  );
}
