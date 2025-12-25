'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import styles from './Sidebar.module.css';
import { Hash, MessageSquare } from 'lucide-react';
import clsx from 'clsx';

export function Sidebar() {
    const { channels, activeChannelId, setActiveChannel, currentUser } = useStore();

    return (
        <div className={styles.sidebar}>
            <div className={styles.header}>
                Shukream HQ
            </div>

            <div className={styles.section}>
                <div className={styles.sectionTitle}>
                    Channels
                </div>
                <ul className={styles.channelList}>
                    {channels.filter(c => c.type === 'public').map(channel => (
                        <li
                            key={channel.id}
                            className={clsx(styles.channelItem, {
                                [styles.channelItemActive]: channel.id === activeChannelId
                            })}
                            onClick={() => setActiveChannel(channel.id)}
                        >
                            <Hash className={styles.channelIcon} />
                            {channel.name}
                        </li>
                    ))}
                </ul>
            </div>

            <div className={styles.section}>
                <div className={styles.sectionTitle}>
                    Direct Messages
                </div>
                {/* Mock DMs for now */}
                <ul className={styles.channelList}>
                    <li className={styles.channelItem}>
                        <MessageSquare className={styles.channelIcon} />
                        AI Assistant
                    </li>
                </ul>
            </div>

        </div>
    );
}
