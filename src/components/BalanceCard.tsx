import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './BalanceCard.module.css';

interface BalanceCardProps {
    balance: string | null;
    isLoading: boolean;
    error: string | null;
}

export default function BalanceCard({ balance, isLoading, error }: BalanceCardProps) {
    const { t } = useLanguage();

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h2 className={styles.title}>{t('balanceTitle')}</h2>
                <span className={styles.networkBadge}>Stellar Testnet</span>
            </div>
            
            <div className={styles.content}>
                {isLoading ? (
                    <div className={styles.loading}>{t('balanceFetching')}</div>
                ) : error ? (
                    <div className={styles.error}>
                        <span className="material-symbols-outlined">error</span>
                        {error}
                    </div>
                ) : (
                    <div className={styles.balanceDisplay}>
                        <span className={styles.amount}>{balance || '0.00'}</span>
                        <span className={styles.currency}>XLM</span>
                    </div>
                )}
            </div>
        </div>
    );
}
