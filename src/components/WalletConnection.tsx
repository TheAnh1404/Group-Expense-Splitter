import React from 'react';
import { formatAddress } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './WalletConnection.module.css';

interface WalletConnectionProps {
    address: string | null;
    isConnecting: boolean;
    onConnect: () => void;
    onDisconnect: () => void;
}

export default function WalletConnection({ address, isConnecting, onConnect, onDisconnect }: WalletConnectionProps) {
    const { t } = useLanguage();

    return (
        <div className={styles.container}>
            {address ? (
                <div className={styles.connectedState}>
                    <div className={styles.addressBadge}>
                        <span className="material-symbols-outlined">account_balance_wallet</span>
                        <span>{formatAddress(address)}</span>
                    </div>
                    <button onClick={onDisconnect} className={styles.disconnectButton}>
                        {t('walletDisconnect')}
                    </button>
                </div>
            ) : (
                <button 
                    onClick={onConnect} 
                    disabled={isConnecting}
                    className={styles.connectButton}
                >
                    <span className="material-symbols-outlined">account_balance_wallet</span>
                    {isConnecting ? t('walletConnecting') : t('walletConnect')}
                </button>
            )}
        </div>
    );
}
