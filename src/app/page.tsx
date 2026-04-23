"use client";

import React, { useState, useEffect } from 'react';
import WalletConnection from '../components/WalletConnection';
import BalanceCard from '../components/BalanceCard';
import SplitBillForm from '../components/SplitBillForm';
import { connectWallet, isWalletConnected } from '../lib/wallet';
import { fetchBalance } from '../lib/stellar';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './page.module.css';

export default function Home() {
    const { t } = useLanguage();
    const [walletAddress, setWalletAddress] = useState<string | null>(null);
    const [isConnecting, setIsConnecting] = useState(false);
    const [balance, setBalance] = useState<string | null>(null);
    const [isLoadingBalance, setIsLoadingBalance] = useState(false);
    const [balanceError, setBalanceError] = useState<string | null>(null);

    // Check on load
    useEffect(() => {
        const checkConn = async () => {
            if (await isWalletConnected()) {
                handleConnect();
            }
        };
        checkConn();
    }, []);

    // Fetch balance when wallet connects
    useEffect(() => {
        if (walletAddress) {
            loadBalance();
        } else {
            setBalance(null);
            setBalanceError(null);
        }
    }, [walletAddress]);

    const handleConnect = async () => {
        setIsConnecting(true);
        try {
            const address = await connectWallet();
            setWalletAddress(address);
        } catch (error) {
            console.error(error);
            alert(t('walletErrorConn'));
        } finally {
            setIsConnecting(false);
        }
    };

    const handleDisconnect = () => {
        setWalletAddress(null);
    };

    const loadBalance = async () => {
        if (!walletAddress) return;
        setIsLoadingBalance(true);
        setBalanceError(null);
        try {
            const bal = await fetchBalance(walletAddress);
            setBalance(bal);
        } catch (err: any) {
            setBalanceError(err.message || t('balanceError'));
        } finally {
            setIsLoadingBalance(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.topSection}>
                <div className={styles.heroText}>
                    <h1 className={styles.title}>{t('appTitle')}</h1>
                    <p className={styles.subtitle}>{t('appDescription')}</p>
                </div>
                <WalletConnection 
                    address={walletAddress}
                    isConnecting={isConnecting}
                    onConnect={handleConnect}
                    onDisconnect={handleDisconnect}
                />
            </div>

            {walletAddress ? (
                <div className={styles.dashboard}>
                    <BalanceCard 
                        balance={balance} 
                        isLoading={isLoadingBalance} 
                        error={balanceError} 
                    />
                    <SplitBillForm currentUserAddress={walletAddress} />
                </div>
            ) : (
                <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>
                        <span className="material-symbols-outlined">link_off</span>
                    </div>
                    <h2>{t('walletNotConnectedTitle')}</h2>
                    <p>{t('walletNotConnectedDesc')}</p>
                </div>
            )}
        </div>
    );
}
