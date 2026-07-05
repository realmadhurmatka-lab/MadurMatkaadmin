'use client';

import { useState, useEffect } from 'react';
import { db } from '@/app/lib/firebase';
import { ref, get, update, push, set } from 'firebase/database';

// Matches mobile app hardcoded list
const GALI_MARKETS = [
    { name: "DISAWAR", time: "05:00 AM" },
    { name: "DELHI BAZAR", time: "03:00 PM" },
    { name: "SHREE GANESH", time: "04:30 PM" },
    { name: "FARIDABAD", time: "06:15 PM" },
    { name: "GAZIABAD", time: "08:15 PM" },
    { name: "GALI", time: "11:00 PM" },
];

export default function GaliDesawarResultsPage() {
    const [results, setResults] = useState<Record<string, string>>({});
    const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [processing, setProcessing] = useState(false);

    // Edit State
    const [editingMarket, setEditingMarket] = useState<{ name: string, time: string } | null>(null);
    const [jodiInput, setJodiInput] = useState('');

    useEffect(() => {
        fetchResults();
    }, [selectedDate]);

    const fetchResults = async () => {
        const newResults: Record<string, string> = {};
        for (const market of GALI_MARKETS) {
            const resultKey = `${market.name}_${selectedDate}`;
            try {
                const snap = await get(ref(db, `results/${resultKey}`));
                if (snap.exists()) {
                    newResults[market.name] = snap.val().jodi || '**';
                } else {
                    newResults[market.name] = '**';
                }
            } catch (e) {
                console.error(e);
            }
        }
        setResults(newResults);
    };

    const handleDeclare = async () => {
        if (!editingMarket) return;
        if (jodiInput.length !== 2) {
            alert("Jodi must be 2 digits (e.g. 05, 99)");
            return;
        }

        if (!confirm(`Declare result for ${editingMarket.name} as ${jodiInput}?`)) return;

        setProcessing(true);
        try {
            const marketName = editingMarket.name;
            const resultKey = `${marketName}_${selectedDate}`;
            const resultPath = `results/${resultKey}`;

            // 1. Process Payouts
            const betsRef = ref(db, 'all_bets');
            const betsSnap = await get(betsRef);

            const winningUsers: Record<string, number> = {};
            const updates: any = {};
            let winnersCount = 0;

            if (betsSnap.exists()) {
                const bets = betsSnap.val();
                Object.entries(bets).forEach(([betId, bet]: [string, any]) => {
                    if (bet.status !== 'pending') return;
                    if (bet.market_name !== marketName) return;

                    // Gali Desawar Betting Logic
                    // Primarily Jodi and Haruf (Single Digit)
                    // We assume:
                    // - 'jodi_digit': matches exact jodiInput
                    // - 'single_digit': matches last digit of jodiInput (Standard Close Digit rule)

                    let isWin = false;
                    const gameType = bet.game_type;
                    const betDigit = (bet.digit || "").toString();

                    if (['jodi_digit', 'digit_based_jodi', 'group_jodi'].includes(gameType)) {
                        if (betDigit === jodiInput) isWin = true;
                    }
                    else if (gameType === 'single_digit') {
                        // Usually implies Haruf A (Open) or B (Close). 
                        // Without specific Open/Close session, standard single digit usually maps to Unit digit (Close).
                        // However, some apps use 'Haruf Inside' (Open) 'Haruf Outside' (Close).
                        // Mobile app generic 'Single Digit' usually means Close/Unit digit in Starline/Gali context if not specified.
                        const closeDigit = jodiInput[1];
                        if (betDigit === closeDigit) isWin = true;
                    }

                    // Calculate Payout
                    let payout = 0;
                    if (isWin) {
                        const amount = parseFloat(bet.amount || bet.points) || 0;
                        let rate = 90; // Standard Gali Rate approx 1:90 for Jodi
                        if (gameType === 'single_digit') rate = 9; // 1:9 for Haruf

                        // We can optimize rates later or pull from config
                        payout = amount * rate;
                    }

                    const newStatus = isWin ? 'won' : 'lost';
                    updates[`/all_bets/${betId}/status`] = newStatus;
                    updates[`/all_bets/${betId}/result_declared_at`] = Date.now();
                    updates[`/all_bets/${betId}/win_amount`] = payout;
                    updates[`/users/${bet.userId}/bets/${betId}/status`] = newStatus;
                    updates[`/users/${bet.userId}/bets/${betId}/win_amount`] = payout;

                    if (isWin) {
                        winningUsers[bet.userId] = (winningUsers[bet.userId] || 0) + payout;
                        winnersCount++;
                    }
                });
            }

            // Execute Updates
            if (Object.keys(updates).length > 0) {
                await update(ref(db), updates);
            }

            // Pay Users
            for (const [uid, amount] of Object.entries(winningUsers)) {
                const userRef = ref(db, `users/${uid}`);
                const userSnap = await get(userRef);
                if (userSnap.exists()) {
                    const current = parseFloat(userSnap.val().wallet_balance || 0);
                    await update(userRef, { wallet_balance: current + amount });

                    // Transaction Log
                    const txRef = push(ref(db, `users/${uid}/transactions`));
                    await set(txRef, {
                        type: 'credit',
                        amount: amount,
                        description: `Win: ${marketName} (${jodiInput})`,
                        timestamp: Date.now()
                    });
                }
            }

            // 2. Save Result
            await update(ref(db, resultPath), { jodi: jodiInput });

            setEditingMarket(null);
            setJodiInput('');
            fetchResults();
            // Send Push Notification
            try {
                const notifTitle = `Gali Desawar Result! 📢`;
                const notifBody = `${marketName} Result: ${jodiInput}`;

                await fetch('/api/send-notification', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title: notifTitle, body: notifBody })
                });
            } catch (err) {
                console.error("Notification failed", err);
            }

            alert(`Result Declared! ${winnersCount} bets won.`);

        } catch (e) {
            console.error(e);
            alert("Error declaring result");
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0F172A] p-6 text-white font-sans">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold tracking-tight text-[#EAB308]">Gali Desawar Results</h1>

                <div className="flex items-center gap-3 bg-[#1E293B] p-2 rounded-lg border border-gray-700">
                    <span className="text-gray-400 text-sm font-medium px-2">Select Date:</span>
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="bg-[#0F172A] border border-gray-600 rounded px-3 py-1 text-white text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {GALI_MARKETS.map((market) => (
                    <div key={market.name} className="bg-[#1E293B] rounded-xl p-5 shadow-lg border border-gray-700">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-white font-bold text-lg uppercase">{market.name}</h3>
                                <p className="text-xs text-gray-400">{market.time}</p>
                            </div>
                            <div className="bg-[#0F172A] border border-gray-600 rounded-full h-10 w-10 flex items-center justify-center font-bold text-[#EAB308]">
                                {results[market.name] || '**'}
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                setEditingMarket(market);
                                setJodiInput(results[market.name] !== '**' ? results[market.name] : '');
                            }}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded text-sm transition"
                        >
                            UPDATE RESULT
                        </button>
                    </div>
                ))}
            </div>

            {/* Edit Modal */}
            {editingMarket && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                    <div className="bg-[#1E293B] rounded-2xl w-full max-w-sm border border-gray-700 p-6">
                        <h3 className="text-xl font-bold text-white mb-2">{editingMarket.name}</h3>
                        <p className="text-gray-400 text-sm mb-6">Enter Winning Jodi (2 Digits)</p>

                        <input
                            type="number"
                            maxLength={2}
                            value={jodiInput}
                            onChange={(e) => setJodiInput(e.target.value)}
                            className="w-full bg-[#0F172A] border border-gray-600 rounded text-center text-4xl font-bold text-white py-4 mb-6 focus:ring-2 focus:ring-[#EAB308] outline-none"
                            placeholder="XX"
                        />

                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={() => setEditingMarket(null)}
                                className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded"
                            >
                                CANCEL
                            </button>
                            <button
                                onClick={handleDeclare}
                                disabled={processing}
                                className="bg-[#EAB308] hover:bg-yellow-600 text-black font-bold py-3 rounded"
                            >
                                {processing ? 'SAVING...' : 'DECLARE'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
