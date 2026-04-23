import React, { useState, useEffect } from 'react';
import ParticipantList from './ParticipantList';
import { calculateSplit } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './SplitBillForm.module.css';

interface SplitBillFormProps {
    currentUserAddress: string;
}

export default function SplitBillForm({ currentUserAddress }: SplitBillFormProps) {
    const { t } = useLanguage();
    const [totalAmount, setTotalAmount] = useState<string>('');
    const [numParticipants, setNumParticipants] = useState<string>('2');
    const [amountPerPerson, setAmountPerPerson] = useState<string>('0.00');

    useEffect(() => {
        setAmountPerPerson(calculateSplit(totalAmount, parseInt(numParticipants)));
    }, [totalAmount, numParticipants]);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>{t('splitDetailsTitle')}</h2>
                <p className={styles.subtitle}>{t('splitDetailsSub')}</p>
            </div>

            <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>{t('totalBillLabel')}</label>
                    <input 
                        type="number" 
                        className={styles.input} 
                        value={totalAmount}
                        onChange={(e) => setTotalAmount(e.target.value)}
                        placeholder="e.g. 500"
                        min="0"
                        step="0.1"
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label className={styles.label}>{t('numParticipantsLabel')}</label>
                    <input 
                        type="number" 
                        className={styles.input} 
                        value={numParticipants}
                        onChange={(e) => setNumParticipants(e.target.value)}
                        min="2"
                        max="20"
                    />
                </div>
            </div>

            <div className={styles.liveCalculation}>
                <div className={styles.calcInfo}>
                    <h3 className={styles.calcTitle}>{t('amountPerPersonTitle')}</h3>
                    <p className={styles.calcSubtitle}>
                        {t('amountPerPersonSub', { n: numParticipants || 0 })}
                    </p>
                </div>
                <div className={styles.calcResult}>
                    <span className={styles.amount}>{amountPerPerson}</span>
                    <span className={styles.currency}>XLM</span>
                </div>
            </div>

            {parseFloat(amountPerPerson) > 0 && (
                <div className={styles.participantSection}>
                    <ParticipantList 
                        numParticipants={parseInt(numParticipants)} 
                        amountPerPerson={amountPerPerson}
                        currentUserAddress={currentUserAddress}
                    />
                </div>
            )}
        </div>
    );
}
