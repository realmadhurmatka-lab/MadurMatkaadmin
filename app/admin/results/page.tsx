'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { db } from '@/app/lib/firebase';
import { ref, get, update, push, set, query, orderByChild, equalTo } from 'firebase/database';

// --- Types ---
type Market = {
    id: string;
    name: string;
    openTime: string;
    closeTime: string;
};

type MarketResult = {
    open_pana?: string;
    open_digit?: string;
    close_pana?: string;
    close_digit?: string;
    jodi?: string;
};

// --- Helper Components ---

const ResultCard = ({
    market,
    result,
    onUpdate
}: {
    market: Market;
    result?: MarketResult;
    onUpdate: (market: Market) => void;
}) => {
    const openPana = result?.open_pana || 'XXX';
    const closePana = result?.close_pana || 'XXX';

    // Calculate Jodi Display
    let jodi = 'XX';
    if (result?.open_digit && result?.close_digit) {
        jodi = `${result.open_digit}${result.close_digit}`;
    } else if (result?.open_digit) {
        jodi = `${result.open_digit}X`;
    }

    // Live status (simple time check)
    const isLive = true; // Simplified for UI

    return (
        <div className="bg-[#1E293B] rounded-xl p-5 shadow-lg border border-gray-700 relative overflow-hidden">
            {/* Status Dot */}
            {isLive && <div className="absolute top-4 right-4 h-3 w-3 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]"></div>}

            <h3 className="text-white font-bold text-lg uppercase mb-1 tracking-wider">{market.name}</h3>
            <p className="text-xs text-gray-400 font-mono mb-4">
                OPEN: <span className="text-green-400">{market.openTime}</span> | CLOSE: <span className="text-red-400">{market.closeTime}</span>
            </p>

            <div className="grid grid-cols-3 gap-2 mb-6 text-center">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest">Open Pana</span>
                    <div className="bg-[#0F172A] py-2 rounded border border-gray-700 text-gray-300 font-mono font-bold">
                        {openPana}
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest">Jodi</span>
                    <div className="bg-[#0F172A] py-2 rounded border border-gray-700 text-gray-300 font-mono font-bold">
                        {jodi}
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest">Close Pana</span>
                    <div className="bg-[#0F172A] py-2 rounded border border-gray-700 text-gray-300 font-mono font-bold">
                        {closePana}
                    </div>
                </div>
            </div>

            <button
                onClick={() => onUpdate(market)}
                className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold py-3 rounded shadow-lg transition-all active:scale-95 text-sm tracking-wide"
            >
                UPDATE RESULT
            </button>
        </div>
    );
};

const UpdateModal = ({
    market,
    onClose,
    onDeclare
}: {
    market: Market;
    onClose: () => void;
    onDeclare: (session: 'OPEN' | 'CLOSE', pana: string) => void;
}) => {
    const [session, setSession] = useState<'OPEN' | 'CLOSE'>('OPEN');
    const [pana, setPana] = useState('');
    const [digit, setDigit] = useState('');

    useEffect(() => {
        if (pana.length === 3) {
            const sum = pana.split('').reduce((acc, curr) => acc + parseInt(curr), 0);
            setDigit((sum % 10).toString());
        } else {
            setDigit('');
        }
    }, [pana]);

    const handleSubmit = () => {
        if (pana.length !== 3) {
            alert("Pana must be 3 digits");
            return;
        }
        if (confirm(`Declare ${session} Result for ${market.name} as ${pana}? This will pay winners instantly.`)) {
            onDeclare(session, pana);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-[#1E293B] rounded-2xl w-full max-w-md border border-gray-700 shadow-2xl overflow-hidden">
                <div className="bg-[#0F172A] p-4 border-b border-gray-700 flex justify-between items-center">
                    <h3 className="text-white font-bold text-lg">Update Results</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">&times;</button>
                </div>

                <div className="p-6">
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold text-[#EAB308] uppercase">{market.name}</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <button
                            onClick={() => setSession('OPEN')}
                            className={`py-3 rounded text-sm font-bold transition-colors ${session === 'OPEN' ? 'bg-[#22C55E] text-white' : 'bg-[#0F172A] text-gray-400'}`}
                        >
                            OPEN RESULT
                        </button>
                        <button
                            onClick={() => setSession('CLOSE')}
                            className={`py-3 rounded text-sm font-bold transition-colors ${session === 'CLOSE' ? 'bg-red-500 text-white' : 'bg-[#0F172A] text-gray-400'}`}
                        >
                            CLOSE RESULT
                        </button>
                    </div>

                    <div className="mb-6">
                        <label className="block text-gray-400 text-xs uppercase tracking-widest mb-2 font-bold">Winning Pana</label>
                        <input
                            type="number"
                            value={pana}
                            onChange={(e) => setPana(e.target.value)}
                            maxLength={3}
                            className="w-full bg-[#0F172A] border border-gray-600 rounded text-xl text-white py-3 px-4 text-center focus:ring-2 focus:ring-[#EAB308] outline-none tracking-[0.5em]"
                            placeholder="123"
                        />
                        {digit && (
                            <div className="mt-2 text-center text-sm text-gray-400">
                                Calculated Digit: <span className="text-white font-bold text-lg">{digit}</span>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={handleSubmit}
                        className="w-full bg-[#EAB308] hover:bg-yellow-600 text-black font-bold py-3 rounded text-sm uppercase tracking-wider"
                    >
                        Declare Result
                    </button>
                </div>
            </div>
        </div>
    );
};


// --- Main Page ---

export default function ResultsPage() {
    const [markets, setMarkets] = useState<Market[]>([]);
    const [results, setResults] = useState<Record<string, MarketResult>>({});
    const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

    // Modal State
    const [selectedMarket, setSelectedMarket] = useState<Market | null>(null);
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        fetchMarkets();
    }, []);

    useEffect(() => {
        fetchResults();
    }, [selectedDate, markets]);

    const fetchMarkets = async () => {
        try {
            const snapshot = await get(ref(db, 'markets'));
            if (snapshot.exists()) {
                const data = snapshot.val();
                const list = Object.entries(data).map(([key, value]: [string, any]) => ({
                    id: key,
                    name: value.name,
                    openTime: value.openTime,
                    closeTime: value.closeTime,
                }));
                // Sort by open time roughly? Or just name.
                setMarkets(list);
            }
        } catch (e) {
            console.error(e);
        }
    };

    const fetchResults = async () => {
        const resultsMap: Record<string, MarketResult> = {};

        for (const market of markets) {
            const resultKey = `${market.name.replace(/\s+/g, '_')}_${selectedDate}`;
            try {
                const snap = await get(ref(db, `results/${resultKey}`));
                if (snap.exists()) {
                    resultsMap[market.id] = snap.val();
                }
            } catch (e) {
                console.error(e);
            }
        }
        setResults(resultsMap);
    };

    const handleDeclareResult = async (session: 'OPEN' | 'CLOSE', pana: string) => {
        if (!selectedMarket) return;
        setProcessing(true);
        const marketName = selectedMarket.name;

        // Calculate Digit
        const sum = pana.split('').reduce((acc, curr) => acc + parseInt(curr), 0);
        const digit = (sum % 10).toString();

        try {
            // --- 0. Prepare Result Context ---
            const resultKey = `${marketName.replace(/\s+/g, '_')}_${selectedDate}`;
            const resultPathFinal = `results/${resultKey}`;

            // Fetch validation data
            const currentResultSnap = await get(ref(db, resultPathFinal));
            const currentResult = currentResultSnap.exists() ? currentResultSnap.val() : {};

            let finalOpenPana = "";
            let finalOpenDigit = "";
            let finalClosePana = "";
            let finalCloseDigit = "";
            let finalJodi = "";

            if (session === 'OPEN') {
                finalOpenPana = pana;
                finalOpenDigit = digit;
                // Close data might not strictly exist yet, but if editing Open after Close, it might.
                finalClosePana = currentResult.close_pana || "";
                finalCloseDigit = currentResult.close_digit || "";
                if (finalCloseDigit) finalJodi = `${finalOpenDigit}${finalCloseDigit}`;
            } else {
                finalClosePana = pana;
                finalCloseDigit = digit;
                finalOpenPana = currentResult.open_pana || "";
                finalOpenDigit = currentResult.open_digit || "";
                if (finalOpenDigit) finalJodi = `${finalOpenDigit}${finalCloseDigit}`;
            }

            // --- 1. Wallet Updates & Bet Status ---
            const betsRef = ref(db, 'all_bets'); // Warning: Scanning all bets is heavy in prod
            const betsSnap = await get(betsRef);

            const winningUsers: Record<string, number> = {};
            const updates: any = {};
            let winnersCount = 0;

            if (betsSnap.exists()) {
                const bets = betsSnap.val();

                Object.entries(bets).forEach(([betId, bet]: [string, any]) => {
                    if (bet.status !== 'pending') return;
                    if (bet.market_name !== marketName) return;

                    // Filter by session, but 'CLOSE' session declaration also settles Jodi/Sangam which might be marked as 'open' or specific types
                    // Actually, Jodi bets are usually marked 'CLOSE' or handled at Close.
                    // Let's rely on specific game logic.

                    let isWin = false;
                    const gameType = bet.game_type;
                    const betDigit = (bet.digit || "").toString();
                    const betSession = bet.session;

                    // --- Game Logic ---

                    // 1. Single Digit (Open or Close)
                    if (gameType === 'single_digit' || gameType === 'single_digit_bulk') {
                        if (betSession === session && betDigit === digit) isWin = true;
                    }

                    // 2. Jodi Family (Jodi Digit, Red Bracket, Digit Based, Group Jodi, Jodi Bulk)
                    // These are settled only when we have a full Jodi (usually at Close)
                    else if (['jodi_digit', 'red_bracket', 'digit_based_jodi', 'group_jodi', 'jodi_bulk'].includes(gameType)) {
                        // Only check if we are determining the Jodi now (i.e., we are Closing, or we are Opening and Close exists? 
                        // Standard: Jodi is declared at Close.
                        if (session === 'CLOSE' && finalJodi && betDigit === finalJodi) {
                            isWin = true;
                        }
                    }

                    // 3. Pana Family (Single, Double, Triple, Panel Group, Motors, Choice, Bulk)
                    // These depend on the specific session (Open Pana or Close Pana)
                    else if ([
                        'single_pana', 'double_pana', 'triple_pana',
                        'panel_group', 'sp_motor', 'dp_motor', 'tp_motor',
                        'choice_pana_sp', 'choice_pana_dp', 'choice_pana_tp', // Normalized names? Assuming format
                        'single_pana_bulk', 'double_pana_bulk', 'triple_pana_bulk'
                    ].includes(gameType)) {
                        if (betSession === session && betDigit === pana) {
                            isWin = true;
                        }
                    }

                    // 7, 8. Half Sangam
                    // A: Open Digit + Close Pana (e.g., "9-579")
                    // B: Open Pana + Close Digit (e.g., "234-1")
                    // These require both Open and Close results. Settled at Close.
                    else if (gameType === 'half_sangam_a' || gameType === 'half_sangam') { // Handling potential naming
                        if (session === 'CLOSE' && finalOpenDigit && finalClosePana) {
                            const winningCombo = `${finalOpenDigit}-${finalClosePana}`;
                            if (betDigit === winningCombo) isWin = true;
                        }
                    }
                    else if (gameType === 'half_sangam_b') {
                        if (session === 'CLOSE' && finalOpenPana && finalCloseDigit) {
                            const winningCombo = `${finalOpenPana}-${finalCloseDigit}`;
                            if (betDigit === winningCombo) isWin = true;
                        }
                    }

                    // 9. Full Sangam / Sangam Bulk
                    // Open Pana + Close Pana (e.g., "234-579")
                    else if (gameType === 'full_sangam' || gameType === 'sangam_bulk') {
                        if (session === 'CLOSE' && finalOpenPana && finalClosePana) {
                            const winningCombo = `${finalOpenPana}-${finalClosePana}`;
                            if (betDigit === winningCombo) isWin = true;
                        }
                    }

                    // 10. Odd Even
                    else if (gameType === 'odd_even') {
                        if (betSession === session) {
                            const isOdd = parseInt(digit) % 2 !== 0;
                            if (isOdd && betDigit.toUpperCase() === 'ODD') isWin = true;
                            if (!isOdd && betDigit.toUpperCase() === 'EVEN') isWin = true;
                        }
                    }

                    // 18. Two Digit Panel
                    // Match First 2 or Last 2 digits of Pana
                    else if (gameType === 'two_digit_panel') {
                        if (betSession === session && pana.length === 3) {
                            const firstTwo = pana.substring(0, 2);
                            const lastTwo = pana.substring(1, 3);
                            if (betDigit === firstTwo || betDigit === lastTwo) isWin = true;
                        }
                    }

                    // Check for Choice Pana specific variations if names differ
                    // Assuming 'choice_pana' might be used with a subtype or just handled by Pana Family block if types are distinct.


                    // --- Payout Calculation ---
                    let payout = 0;
                    if (isWin) {
                        const amount = parseFloat(bet.amount || bet.points) || 0;
                        let rate = 1;

                        switch (gameType) {
                            case 'single_digit':
                            case 'single_digit_bulk':
                            case 'odd_even':
                                rate = 10; break;

                            case 'jodi_digit':
                            case 'red_bracket':
                            case 'digit_based_jodi':
                            case 'group_jodi':
                            case 'jodi_bulk':
                            case 'two_digit_panel':
                                rate = 100; break;

                            case 'single_pana':
                            case 'panel_group':
                            case 'sp_motor':
                            case 'choice_pana_sp':
                            case 'single_pana_bulk':
                                rate = 140; break;

                            case 'double_pana':
                            case 'dp_motor':
                            case 'choice_pana_dp':
                            case 'double_pana_bulk':
                                rate = 280; break;

                            case 'triple_pana':
                            case 'tp_motor':
                            case 'choice_pana_tp':
                            case 'triple_pana_bulk':
                                rate = 600; break;

                            case 'half_sangam':
                            case 'half_sangam_a':
                            case 'half_sangam_b':
                                rate = 1100; break;

                            case 'full_sangam':
                            case 'sangam_bulk':
                                rate = 12000; break;

                            default: rate = 1;
                        }
                        payout = amount * rate;
                    }

                    const newStatus = isWin ? 'won' : 'lost';

                    updates[`/all_bets/${betId}/status`] = newStatus;
                    updates[`/all_bets/${betId}/result_declared_at`] = Date.now();
                    updates[`/all_bets/${betId}/win_amount`] = payout;
                    updates[`/users/${bet.userId}/bets/${betId}/status`] = newStatus;
                    updates[`/users/${bet.userId}/bets/${betId}/win_amount`] = payout;

                    if (isWin) {
                        winnersCount++;
                        // Accumulate winnings for wallet update
                        winningUsers[bet.userId] = (winningUsers[bet.userId] || 0) + payout;
                    }
                });
            }

            // Bulk Status Update
            if (Object.keys(updates).length > 0) {
                await update(ref(db), updates);
            }

            // Pay Winners
            for (const [uid, amount] of Object.entries(winningUsers)) {
                const userRef = ref(db, `users/${uid}`);
                const userSnap = await get(userRef);
                if (userSnap.exists()) {
                    const current = parseFloat(userSnap.val().wallet_balance || 0);
                    await update(userRef, { wallet_balance: current + amount });

                    // Transaction
                    const txRef = push(ref(db, `users/${uid}/transactions`));
                    await set(txRef, {
                        type: 'credit',
                        amount: amount,
                        description: `Win: ${marketName} (${session})`,
                        timestamp: Date.now()
                    });
                }
            }

            // --- 2. Update Result History ---
            const resultUpdate: any = {};
            if (session === 'OPEN') {
                resultUpdate['open_pana'] = pana;
                resultUpdate['open_digit'] = digit;
                if (finalJodi) resultUpdate['jodi'] = finalJodi;
                else resultUpdate['jodi'] = `${digit}X`;
            } else {
                resultUpdate['close_pana'] = pana;
                resultUpdate['close_digit'] = digit;
                if (finalJodi) resultUpdate['jodi'] = finalJodi;
                else resultUpdate['jodi'] = `X${digit}`;
            }

            await update(ref(db, resultPathFinal), resultUpdate);

            // Refresh
            await fetchResults();
            setSelectedMarket(null);
            // Send Push Notification
            try {
                const notifTitle = `${marketName} Result Declared! 📢`;
                let notifBody = "";
                if (session === 'OPEN') {
                    notifBody = `${marketName} OPEN: ${pana}-${digit}`;
                } else {
                    notifBody = `${marketName} CLOSE: ${finalJodi || digit}-${pana}`;
                }

                await fetch('/api/send-notification', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title: notifTitle, body: notifBody })
                });
            } catch (err) {
                console.error("Notification failed", err);
            }

            alert(`Success! declared ${session} result for ${marketName}. ${winnersCount} winners paid.`);

        } catch (e) {
            console.error(e);
            alert("Error declaring result");
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0F172A] p-6 text-white font-sans">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold tracking-tight">Declare Results</h1>

                <div className="flex gap-4">
                    <Link href="/admin/results/kingstarline" className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded text-sm transition-colors">
                        King Starline
                    </Link>
                    <Link href="/admin/results/galidesawar" className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded text-sm transition-colors">
                        Gali Desawar
                    </Link>
                </div>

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

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                {markets.map(market => (
                    <ResultCard
                        key={market.id}
                        market={market}
                        result={results[market.id]}
                        onUpdate={(m) => setSelectedMarket(m)}
                    />
                ))}
            </div>

            {/* Modal */}
            {selectedMarket && (
                <UpdateModal
                    market={selectedMarket}
                    onClose={() => setSelectedMarket(null)}
                    onDeclare={handleDeclareResult}
                />
            )}

            {processing && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-60">
                    <div className="bg-white p-6 rounded-lg flex items-center gap-4">
                        <div className="animate-spin h-6 w-6 border-4 border-blue-500 border-t-transparent rounded-full"></div>
                        <span className="text-black font-bold">Processing Payouts...</span>
                    </div>
                </div>
            )}
        </div>
    );
}
