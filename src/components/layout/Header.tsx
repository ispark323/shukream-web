'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import styles from './Header.module.css';
import { Hash } from 'lucide-react';

export function Header() {
    const { channels, activeChannelId } = useStore();
    const activeChannel = channels.find(c => c.id === activeChannelId);

    return (
        <header className={styles.header}>
            <div className={styles.title}>
                <Hash size={18} className={styles.hash} />
                {activeChannel?.name || 'select-channel'}
            </div>
        </header>
    );
}
