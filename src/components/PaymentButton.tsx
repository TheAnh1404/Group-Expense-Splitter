import React, { useState } from 'react';
import { createPaymentTransaction, submitTransaction } from '../lib/stellar';
import { signTransactionWithWallet } from '../lib/wallet';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './PaymentButton.module.css';

interface PaymentButtonProps {
    amount: string;
    receiverAddress: string;
    senderAddress: string;
}

export default function PaymentButton({ amount, receiverAddress, senderAddress }: PaymentButtonProps) {
    const { t } = useLanguage();
    const [status, setStatus] = useState<'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR'>('IDLE');
    const [txHash, setTxHash] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const handlePayment = async () => {
        if (!receiverAddress || receiverAddress.length !== 56) {
            setStatus('ERROR');
            setErrorMsg(t('invalidAddress'));
            return;
        }

        setStatus('LOADING');
        setErrorMsg(null);

        try {
            // 1. Build
            const tx = await createPaymentTransaction(senderAddress, receiverAddress, amount);
            
            // 2. Sign
            const signedXdr = await signTransactionWithWallet(tx.toXDR(), 'TESTNET');
            
            // 3. Submit
            const result = await submitTransaction(signedXdr);
            
            setTxHash(result.hash);
            setStatus('SUCCESS');
        } catch (error: any) {
            console.error("Payment failed", error);
            setStatus('ERROR');
            setErrorMsg(error.message || t('txFailed'));
        }
    };

    if (status === 'SUCCESS' && txHash) {
        return (
            <div className={styles.successBadge}>
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>check_circle</span>
                {t('btnPaid')}
                <a 
                    href={`https://stellar.expert/explorer/testnet/tx/${txHash}`}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.explorerLink}
                    title="View on Stellar Expert"
                >
                    <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
                </a>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {status === 'ERROR' && <span className={styles.errorText}>{errorMsg}</span>}
            <button 
                className={styles.payButton}
                onClick={handlePayment}
                disabled={status === 'LOADING'}
            >
                {status === 'LOADING' ? t('btnSending') : t('btnSend')}
            </button>
        </div>
    );
}
