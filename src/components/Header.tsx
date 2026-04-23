"use client";

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './Header.module.css';

export default function Header() {
    const { language, setLanguage } = useLanguage();

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'vi' : 'en');
    };

    return (
        <header className={styles.globalHeader}>
            <div className={styles.brand}>
                <span className="material-symbols-outlined logoIcon" style={{ color: 'var(--primary)' }}>account_balance_wallet</span>
                <span className={styles.brandName}>StellarSplit</span>
            </div>
            
            <button className={styles.langToggle} onClick={toggleLanguage}>
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>language</span>
                <span className={styles.langText}>{language === 'en' ? 'EN' : 'VI'}</span>
            </button>
        </header>
    );
}
