"use client";

import { useState, useEffect } from "react";
import {
  StellarWalletsKit,
  Networks,
} from "@creit.tech/stellar-wallets-kit";
import { defaultModules } from "@creit.tech/stellar-wallets-kit/modules/utils";
import { FREIGHTER_ID } from "@creit.tech/stellar-wallets-kit/modules/freighter";
import { XBULL_ID } from "@creit.tech/stellar-wallets-kit/modules/xbull";

export function useStellarWallet() {
  const [address, setAddress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    // Initialize the kit only on the client side
    let isMounted = true;
    if (isMounted) {
      StellarWalletsKit.init({
        network: Networks.TESTNET,
        selectedWalletId: FREIGHTER_ID,
        modules: defaultModules(),
      });
    }
    return () => { isMounted = false; };
  }, []);

  const connect = async () => {
    setIsConnecting(true);
    setError(null);
    try {
      // authModal handles setting the wallet, picking the module and returning the address
      const result = await StellarWalletsKit.authModal();
      setAddress(result.address);
    } catch (e: any) {
      console.warn("Wallet connection failed:", e?.message);
      if (e?.message?.includes("not found") || e?.message?.includes("installed")) {
        setError("Wallet not installed or not found");
      } else {
        setError(e?.message || "User rejected connection");
      }
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnect = async () => {
    await StellarWalletsKit.disconnect();
    setAddress(null);
    setError(null);
  };

  const signTx = async (xdr: string) => {
    const { signedTxXdr } = await StellarWalletsKit.signTransaction(xdr);
    return signedTxXdr;
  };

  return {
    address,
    connect,
    disconnect,
    signTx,
    error,
    isConnecting,
    wallets: [FREIGHTER_ID, XBULL_ID],
  };
}
