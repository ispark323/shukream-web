'use client';

import React, { useState, KeyboardEvent } from 'react';
import { useStore } from '@/lib/store';
import styles from './MessageInput.module.css';
import { Send } from 'lucide-react';

export function MessageInput() {
    const [content, setContent] = useState('');
    const { activeChannelId, addMessage, currentUser } = useStore();

    const handleSend = () => {
        if (!content.trim()) return;

        addMessage({
            id: crypto.randomUUID(),
            channelId: activeChannelId,
            content: content,
            userId: currentUser.id,
            createdAt: Date.now(),
            role: 'user'
        });

        if (activeChannelId === 'c3') {
            setTimeout(() => {
                addMessage({
                    id: crypto.randomUUID(),
                    channelId: activeChannelId,
                    content: "I'm a mock AI responding to: " + content,
                    userId: 'system',
                    createdAt: Date.now(),
                    role: 'assistant'
                });
            }, 1000);
        }

        setContent('');
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.inputWrapper}>
                <textarea
                    className={styles.textArea}
                    placeholder="Message..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onKeyDown={handleKeyDown}
                    rows={1}
                />
                <div className={styles.toolbar}>
                    <button
                        className={styles.sendButton}
                        onClick={handleSend}
                        disabled={!content.trim()}
                    >
                        <Send size={14} style={{ marginRight: 4 }} />
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}
