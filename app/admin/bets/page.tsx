"use client";
import React, { useState, useEffect } from 'react';
import { ref, onValue } from "firebase/database";
import { db } from "../../lib/firebase";

export default function LiveBetsPage() {
    const [bets, setBets] = useState<any[]>([]);
    const [filter, setFilter] = useState('');

    useEffect(() => {
        const betsRef = ref(db, 'all_bets');
        const unsubscribe = onValue(betsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) { // Reversed for newest first
                const betsList = Object.keys(data).map(key => ({
                    id: key,
                    ...data[key]
                })).reverse();
                setBets(betsList);
            } else {
                setBets([]);
            }
        });
        return () => unsubscribe();
    }, []);

    const filteredBets = bets.filter(b =>
        b.market_name?.toLowerCase().includes(filter.toLowerCase()) ||
        b.userName?.toLowerCase().includes(filter.toLowerCase()) ||
        b.digit?.includes(filter)
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h2 className="text-3xl font-bold text-white">Live Bets</h2>
                <input
                    type="text"
                    placeholder="Search Bet..."
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                    className="bg-slate-800 text-white px-4 py-2 rounded-xl border border-slate-700 outline-none focus:border-yellow-500 w-full md:w-64"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredBets.map((bet) => (
                    <div key={bet.id} className="bg-slate-800 p-4 rounded-xl border border-slate-700 hover:border-yellow-500 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <p className="text-yellow-500 font-bold text-sm">{bet.market_name}</p>
                                <p className="text-slate-300 text-xs">{bet.game_type?.replace('_', ' ').toUpperCase()}</p>
                            </div>
                            <span className="bg-blue-600/20 text-blue-400 text-xs px-2 py-1 rounded">
                                {bet.session}
                            </span>
                        </div>
                        <div className="flex justify-between items-end mt-4">
                            <div className="text-center">
                                <p className="text-slate-500 text-xs uppercase">Number</p>
                                <p className="text-2xl font-bold text-white">{bet.digit}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-slate-500 text-xs uppercase">Points</p>
                                <p className="text-xl font-bold text-green-400">₹{bet.points}</p>
                            </div>
                        </div>
                        <div className="mt-3 pt-3 border-t border-slate-700 flex justify-between text-xs text-slate-500">
                            <span>{bet.userName || 'Unknown'}</span>
                            <span>{new Date(bet.placed_at || Date.now()).toLocaleTimeString()}</span>
                        </div>
                    </div>
                ))}
                {filteredBets.length === 0 && <p className="text-slate-500 col-span-3 text-center py-8">No bets found</p>}
            </div>
        </div>
    );
}
