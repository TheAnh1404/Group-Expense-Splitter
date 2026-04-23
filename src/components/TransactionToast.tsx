"use client";

import React, { useEffect } from "react";
import type { TxStatus } from "../types";
import styles from "./TransactionToast.module.css";

export default function TransactionToast({
  status,
  hash,
  onClose,
}: {
  status: TxStatus;
  hash: string | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (status === "success" || status === "failed") {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [status, onClose]);

  if (status === "idle") return null;

  const statusClass = 
    status === "pending" ? styles.pending :
    status === "success" ? styles.success :
    styles.failed;

  return (
    <div className={styles.toastWrapper}>
      <div className={`${styles.toast} ${statusClass}`}>
        <div className={styles.content}>
          <div className={styles.textGroup}>
            <h4 className={styles.title}>
              {status === "pending" && "Transaction Pending..."}
              {status === "success" && "Transaction Successful!"}
              {status === "failed" && "Transaction Failed"}
            </h4>
            {hash && (
              <a
                href={`https://stellar.expert/explorer/testnet/tx/${hash}`}
                target="_blank"
                rel="noreferrer"
                className={styles.link}
              >
                View on Explorer
              </a>
            )}
          </div>
          <button onClick={onClose} className={styles.closeBtn}>&times;</button>
        </div>
      </div>
    </div>
  );
}
