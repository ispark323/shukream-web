'use client';

import React, { useEffect, useRef } from 'react';
import { useStore } from '@/lib/store';
import styles from './MessageList.module.css';

export function MessageList() {
    const { messages, activeChannelId } = useStore();
    const channelMessages = messages.filter(m => m.channelId === activeChannelId);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [channelMessages]);

    return (
        <div className={styles.list} ref={scrollRef}>
            {channelMessages.map((msg) => (
                <div key={msg.id} className={styles.message}>
                    <div className={styles.avatar}>
                        {/* Placeholder for avatar image */}
                        <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${msg.userId}`} alt="" style={{ width: '100%', height: '100%', borderRadius: 4 }} />
                    </div>
                    <div className={styles.content}>
                        <div className={styles.messageHeader}>
                            <span className={styles.sender}>{msg.userId === 'system' ? 'System' : 'User'}</span>
                            <span className={styles.timestamp}>{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div className={styles.body}>
                            {msg.content}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
