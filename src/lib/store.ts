import { create } from 'zustand';

export type User = {
    id: string;
    name: string;
    avatar?: string;
    status: 'online' | 'offline' | 'busy';
};

export type Message = {
    id: string;
    channelId: string;
    content: string;
    userId: string;
    createdAt: number;
    role: 'user' | 'assistant'; // to distinguish AI
};

export type Channel = {
    id: string;
    name: string;
    type: 'public' | 'private' | 'dm';
};

interface AppState {
    currentUser: User;
    channels: Channel[];
    activeChannelId: string;
    messages: Message[];

    setActiveChannel: (channelId: string) => void;
    addMessage: (message: Message) => void;
}

export const useStore = create<AppState>((set) => ({
    currentUser: {
        id: 'u1',
        name: 'User',
        status: 'online',
    },
    channels: [
        { id: 'c1', name: 'general', type: 'public' },
        { id: 'c2', name: 'random', type: 'public' },
        { id: 'c3', name: 'ai-chat', type: 'public' },
    ],
    activeChannelId: 'c1',
    messages: [
        { id: 'm1', channelId: 'c1', content: 'Welcome to the general channel!', userId: 'system', createdAt: Date.now(), role: 'assistant' },
    ],

    setActiveChannel: (id) => set({ activeChannelId: id }),
    addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
}));
