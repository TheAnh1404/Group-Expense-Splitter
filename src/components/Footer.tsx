"use client";

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
    const { t } = useLanguage();
    
    return (
        <footer className="globalFooter">
            <p>{t('footer')}</p>
        </footer>
    );
}
