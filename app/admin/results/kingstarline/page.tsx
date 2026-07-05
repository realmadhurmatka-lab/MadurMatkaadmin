'use client';

import { useState, useEffect } from 'react';
import { db } from '@/app/lib/firebase';
import { ref, get, update, push, set } from 'firebase/database';

const TIME_SLOTS = [
    "10:30 AM", "11:30 AM", "12:30 PM", "01:30 PM",
    "02:30 PM", "03:30 PM", "04:30 PM", "05:30 PM",
    "06:30 PM", "07:30 PM", "08:30 PM", "09:30 PM"
];

type StarlineResult = {
    pana: string;
    digit: string;
};

export default function KingStarlineResultsPage() {
    const [results, setResults] = useState<Record<string, StarlineResult>>({});
    const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

    // Form State
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
    const [panaInput, setPanaInput] = useState('');
    const [digitInput, setDigitInput] = useState('');
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        if (panaInput.length === 3) {
            const sum = panaInput.split('').reduce((a, b) => a + parseInt(b), 0);
            setDigitInput((sum % 10).toString());
        } else {
            setDigitInput('');
        }
    }, [panaInput]);

    useEffect(() => {
        fetchResults();
    }, [selectedDate]);

    const fetchResults = async () => {
        const newResults: Record<string, StarlineResult> = {};
        for (const slot of TIME_SLOTS) {
            // Key Format: STARLINE_10_30_AM_2023-01-01
            const timeKey = slot.replaceAll(' ', '_').replaceAll(':', '_');
            const resultKey = `STARLINE_${timeKey}_${selectedDate}`;

            try {
                const snap = await get(ref(db, `results/${resultKey}`));
                if (snap.exists()) {
                    newResults[slot] = snap.val();
                }
            } catch (e) {
                console.error(e);
            }
        }
        setResults(newResults);
    };

    const handleDeclare = async () => {
        if (!selectedSlot) return;
        if (panaInput.length !== 3 || digitInput === '') {
            alert("Please enter valid 3-digit Pana");
            return;
        }

        if (!confirm(`Declare result for ${selectedSlot} as ${panaInput} - ${digitInput}?`)) return;

        setProcessing(true);
        try {
            const timeKey = selectedSlot.replaceAll(' ', '_').replaceAll(':', '_');
            const resultKey = `STARLINE_${timeKey}_${selectedDate}`;
            const marketName = `STARLINE ${selectedSlot}`; // Important: Must match Mobile App logic

            // 1. Process Payouts
            const betsRef = ref(db, 'all_bets'); // Warning: Full scan
            const betsSnap = await get(betsRef);

            const winningUsers: Record<string, number> = {};
            const updates: any = {};
            let winnersCount = 0;

            if (betsSnap.exists()) {
                const bets = betsSnap.val();
                Object.entries(bets).forEach(([betId, bet]: [string, any]) => {
                    if (bet.status !== 'pending') return;
                    if (bet.market_name !== marketName) return;

                    // Starline Logic
                    let isWin = false;
                    const gameType = bet.game_type; // single_digit, single_pana, double_pana, triple_pana
                    const betDigit = (bet.digit || "").toString();

                    if (gameType === 'single_digit') {
                        if (betDigit === digitInput) isWin = true;
                    }
                    else if (['single_pana', 'double_pana', 'triple_pana'].includes(gameType)) {
                        if (betDigit === panaInput) isWin = true;
                    }

                    // Payout Rate
                    let payout = 0;
                    if (isWin) {
                        const amount = parseFloat(bet.amount || bet.points) || 0;
                        let rate = 10; // Default Single Digit
                        if (['single_pana'].includes(gameType)) rate = 140;
                        if (['double_pana'].includes(gameType)) rate = 280;
                        if (['triple_pana'].includes(gameType)) rate = 600;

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
                        description: `Win: ${marketName} (${panaInput}-${digitInput})`,
                        timestamp: Date.now()
                    });
                }
            }

            // 2. Save Result
            await update(ref(db, `results/${resultKey}`), {
                pana: panaInput,
                digit: digitInput
            });

            // Send Push Notification
            try {
                const notifTitle = `King Starline Result! 📢`;
                const notifBody = `${selectedSlot} Result: ${panaInput}-${digitInput}`;

                await fetch('/api/send-notification', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title: notifTitle, body: notifBody })
                });
            } catch (err) {
                console.error("Notification failed", err);
            }

            setSelectedSlot(null);
            setPanaInput('');
            fetchResults();
            alert(`Result Declared! ${winnersCount} bets won.`);

        } catch (e) {
            console.error(e);
            alert("Error");
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0F172A] p-6 text-white font-sans">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold tracking-tight text-[#EAB308]">King Starline Results</h1>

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

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {TIME_SLOTS.map((slot) => {
                    const res = results[slot];
                    return (
                        <div key={slot} className="bg-[#1E293B] rounded-lg border border-gray-700 p-4 flex flex-col items-center shadow-md relative overflow-hidden">
                            {res && <div className="absolute top-0 right-0 bg-green-500 w-3 h-3 rounded-bl-lg"></div>}

                            <div className="text-gray-400 text-sm mb-2 font-mono">{slot}</div>

                            <div className="bg-[#0F172A] rounded px-4 py-2 border border-gray-600 mb-3 w-full text-center">
                                {res ? (
                                    <span className="text-xl font-bold text-white tracking-widest">{res.pana}-{res.digit}</span>
                                ) : (
                                    <span className="text-gray-600 tracking-widest">***-*</span>
                                )}
                            </div>

                            <button
                                onClick={() => {
                                    setSelectedSlot(slot);
                                    if (res) {
                                        setPanaInput(res.pana);
                                    } else {
                                        setPanaInput('');
                                    }
                                }}
                                className={`text-xs font-bold py-2 px-4 rounded w-full ${res ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-pink-600 hover:bg-pink-700 text-white'}`}
                            >
                                {res ? 'EDIT' : 'DECLARE'}
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Edit Modal */}
            {selectedSlot && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                    <div className="bg-[#1E293B] rounded-2xl w-full max-w-sm border border-gray-700 p-6">
                        <h3 className="text-xl font-bold text-white mb-2">{selectedSlot}</h3>
                        <p className="text-gray-400 text-sm mb-6">Enter Winning Pana (3 Digits)</p>

                        <input
                            type="number"
                            maxLength={3}
                            value={panaInput}
                            onChange={(e) => setPanaInput(e.target.value)}
                            className="w-full bg-[#0F172A] border border-gray-600 rounded text-center text-4xl font-bold text-white py-4 mb-2 focus:ring-2 focus:ring-[#EAB308] outline-none tracking-widest"
                            placeholder="***"
                        />

                        {digitInput && (
                            <div className="text-center text-gray-400 text-sm mb-6">
                                Calculated Digit: <span className="text-[#EAB308] font-bold text-lg">{digitInput}</span>
                            </div>
                        )}
                        {!digitInput && <div className="mb-6 h-6"></div>}

                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={() => setSelectedSlot(null)}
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
