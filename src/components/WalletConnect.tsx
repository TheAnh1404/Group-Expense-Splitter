"use client";

import React from "react";
import { useStellarWallet } from "../hooks/useStellarWallet";
import styles from "./WalletConnect.module.css";

export default function WalletConnect({
  walletHook,
}: {
  walletHook: ReturnType<typeof useStellarWallet>;
}) {
  const { address, connect, disconnect, error, isConnecting } = walletHook;

  return (
    <div className={styles.container}>
      {error && <span className={styles.error}>{error}</span>}
      {address ? (
        <div className={styles.addressGroup}>
          <span className={styles.addressBadge}>
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
          <button onClick={disconnect} className={styles.disconnectBtn}>
            Disconnect
          </button>
        </div>
      ) : (
        <button
          onClick={() => connect()}
          disabled={isConnecting}
          className={styles.connectBtn}
        >
          {isConnecting ? "Connecting..." : "Connect Wallet"}
        </button>
      )}
    </div>
  );
}
