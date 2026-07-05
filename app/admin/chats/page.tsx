"use client";
import React, { useState, useEffect, useRef } from 'react';
import { ref, onValue, push, get, child } from "firebase/database";
import { db } from "../../lib/firebase";

type ChatMessage = {
    id: string;
    text: string;
    sender: 'user' | 'admin';
    timestamp: number;
    read: boolean;
};

export default function ChatsPage() {
    const [activeChats, setActiveChats] = useState<{ uid: string, lastMessage: any, userName: string }[]>([]);
    const [selectedChat, setSelectedChat] = useState<string | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [replyText, setReplyText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const chatsRef = ref(db, 'chats');
        const unsubscribe = onValue(chatsRef, async (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const chatUids = Object.keys(data);
                const chatsList = await Promise.all(chatUids.map(async (uid) => {
                    const userSnap = await get(child(ref(db, 'users'), uid));
                    const userData = userSnap.val();
                    const messages = data[uid];
                    const msgKeys = Object.keys(messages);
                    const lastMsgKey = msgKeys[msgKeys.length - 1];
                    return {
                        uid,
                        userName: userData?.name || 'Unknown User',
                        lastMessage: messages[lastMsgKey]
                    };
                }));
                setActiveChats(chatsList);
            }
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (!selectedChat) return;
        const messagesRef = ref(db, `chats/${selectedChat}`);
        const unsubscribe = onValue(messagesRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const msgList = Object.keys(data).map(key => ({ id: key, ...data[key] })).sort((a: any, b: any) => a.timestamp - b.timestamp);
                setMessages(msgList);
            } else setMessages([]);
        });
        return () => unsubscribe();
    }, [selectedChat]);

    useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

    const sendReply = async () => {
        if (!replyText.trim() || !selectedChat) return;
        await push(ref(db, `chats/${selectedChat}`), {
            text: replyText, sender: 'admin', timestamp: Date.now(), read: false
        });
        setReplyText('');
    };

    return (
        <div className="flex flex-col md:flex-row h-[calc(100vh-100px)] gap-6">
            <div className="w-full md:w-1/3 bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden flex flex-col h-1/3 md:h-full">
                <div className="p-4 bg-slate-900 border-b border-slate-700">
                    <h3 className="font-bold text-white">Inbox</h3>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {activeChats.map(chat => (
                        <div key={chat.uid} onClick={() => setSelectedChat(chat.uid)} className={`p-4 border-b border-slate-700 cursor-pointer ${selectedChat === chat.uid ? 'bg-slate-700 border-l-4 border-yellow-500' : ''}`}>
                            <h4 className="font-bold text-white">{chat.userName || 'User'}</h4>
                            <p className="text-sm text-slate-400 truncate">{chat.lastMessage?.text}</p>
                        </div>
                    ))}
                    {activeChats.length === 0 && <p className="text-slate-500 p-4 text-center">No active chats.</p>}
                </div>
            </div>
            <div className="flex-1 bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden flex flex-col">
                {selectedChat ? (
                    <>
                        <div className="flex-1 p-4 overflow-y-auto space-y-4">
                            {messages.map(msg => (
                                <div key={msg.id} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`p-3 rounded-xl max-w-[80%] ${msg.sender === 'admin' ? 'bg-yellow-500 text-slate-900' : 'bg-slate-700 text-white'}`}>
                                        <p>{msg.text}</p>
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>
                        <div className="p-4 border-t border-slate-700 flex gap-2">
                            <input value={replyText} onChange={e => setReplyText(e.target.value)} className="flex-1 bg-slate-900 text-white p-3 rounded-xl border border-slate-600 outline-none focus:border-yellow-500" placeholder="Type reply..." />
                            <button onClick={sendReply} className="bg-yellow-500 text-slate-900 px-6 font-bold rounded-xl hover:bg-yellow-400">Send</button>
                        </div>
                    </>
                ) : <div className="flex-1 flex items-center justify-center text-slate-500">Select a chat</div>}
            </div>
        </div>
    );
}
