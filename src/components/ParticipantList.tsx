import React, { useState, useEffect } from 'react';
import PaymentButton from './PaymentButton';
import { formatAddress } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './ParticipantList.module.css';

interface ParticipantListProps {
    numParticipants: number;
    amountPerPerson: string;
    currentUserAddress: string;
}

export default function ParticipantList({ numParticipants, amountPerPerson, currentUserAddress }: ParticipantListProps) {
    const { t } = useLanguage();
    const [addresses, setAddresses] = useState<string[]>([]);

    useEffect(() => {
        // Adjust addresses array based on numParticipants (excluding the current user)
        const targetLength = Math.max(0, numParticipants - 1);
        setAddresses(prev => {
            const newAddresses = [...prev];
            if (newAddresses.length < targetLength) {
                while (newAddresses.length < targetLength) {
                    newAddresses.push('');
                }
            } else if (newAddresses.length > targetLength) {
                newAddresses.length = targetLength;
            }
            return newAddresses;
        });
    }, [numParticipants]);

    const handleAddressChange = (index: number, value: string) => {
        const newAddresses = [...addresses];
        newAddresses[index] = value;
        setAddresses(newAddresses);
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>{t('paymentListTitle')}</h3>
                <p className={styles.subtitle}>{t('paymentListSub')}</p>
            </div>

            <div className={styles.list}>
                {/* Current User Row */}
                <div className={styles.participantRow}>
                    <div className={styles.userInfo}>
                        <div className={styles.avatarYou}>You</div>
                        <div className={styles.details}>
                            <span className={styles.name}>{t('yourShare')}</span>
                            <span className={styles.address}>{formatAddress(currentUserAddress)}</span>
                        </div>
                    </div>
                    <div className={styles.actions}>
                        <span className={styles.amountBadge}>{amountPerPerson} XLM</span>
                        <span className={styles.coveredStatus}>{t('covered')}</span>
                    </div>
                </div>

                {/* Other Participants */}
                {addresses.map((addr, index) => (
                    <div key={index} className={styles.participantRow}>
                        <div className={styles.userInfo}>
                            <div className={styles.avatarOther}>P{index + 2}</div>
                            <div className={styles.inputContainer}>
                                <input 
                                    type="text" 
                                    className={styles.addressInput}
                                    placeholder={t('placeholderAddress')}
                                    value={addr}
                                    onChange={(e) => handleAddressChange(index, e.target.value)}
                                />
                            </div>
                        </div>
                        <div className={styles.actions}>
                            <span className={styles.amountBadge}>{amountPerPerson} XLM</span>
                            <PaymentButton 
                                amount={amountPerPerson} 
                                receiverAddress={addr} 
                                senderAddress={currentUserAddress}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
