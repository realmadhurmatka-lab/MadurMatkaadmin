"use client";
import React, { useState, useEffect } from 'react';
import { ref, onValue, update, child } from "firebase/database";
import { db } from "../../lib/firebase";

type Market = {
    id: string;
    name: string;
    openTime: string;
    closeTime: string;
    status: 'OPEN' | 'CLOSE';
    position?: number;
};

export default function MarketManagementPage() {
    const [markets, setMarkets] = useState<Market[]>([]);
    const [showAddMarketModal, setShowAddMarketModal] = useState(false);

    useEffect(() => {
        const marketsRef = ref(db, 'markets');
        const unsubscribeMarkets = onValue(marketsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const marketsList = Object.keys(data).map(key => ({
                    id: key,
                    position: 0, // Default
                    ...data[key]
                }));
                // Sort by position
                marketsList.sort((a, b) => (a.position || 0) - (b.position || 0));
                setMarkets(marketsList);
            } else {
                setMarkets([]);
            }
        });
        return () => unsubscribeMarkets();
    }, []);

    const handleToggleStatus = async (marketId: string, currentStatus: string) => {
        const newStatus = currentStatus === 'OPEN' ? 'CLOSE' : 'OPEN';
        await update(ref(db, `markets/${marketId}`), {
            status: newStatus
        });
    };

    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

    const handleDragStart = (e: React.DragEvent, index: number) => {
        setDraggedIndex(index);
        e.dataTransfer.effectAllowed = "move";
    };

    const handleDragOver = (e: React.DragEvent, index: number) => {
        e.preventDefault();
        if (draggedIndex === null || draggedIndex === index) return;

        const newMarkets = [...markets];
        const itemToMove = newMarkets[draggedIndex];
        newMarkets.splice(draggedIndex, 1);
        newMarkets.splice(index, 0, itemToMove);
        setDraggedIndex(index);
        setMarkets(newMarkets);
    };

    const handleDragEnd = async () => {
        setDraggedIndex(null);
        // Save new positions to Firebase
        const updates: any = {};
        markets.forEach((market, idx) => {
            updates[`markets/${market.id}/position`] = idx + 1;
        });
        await update(ref(db), updates);
    };

    const [editingMarket, setEditingMarket] = useState<Market | null>(null);

    const MarketModal = ({ market }: { market?: Market | null }) => {
        const [name, setName] = useState(market?.name || '');
        const [openTime, setOpenTime] = useState('');
        const [closeTime, setCloseTime] = useState('');

        useEffect(() => {
            // Helper to convert "10:00 AM" to "10:00" for time input
            const parseToInputTime = (timeStr: string) => {
                if (!timeStr) return "";
                const [time, period] = timeStr.split(" ");
                let [hours, minutes] = time.split(":");
                let h = parseInt(hours, 10);
                if (period === "PM" && h < 12) h += 12;
                if (period === "AM" && h === 12) h = 0;
                return `${h.toString().padStart(2, '0')}:${minutes}`;
            };

            if (market) {
                setOpenTime(parseToInputTime(market.openTime));
                setCloseTime(parseToInputTime(market.closeTime));
            }
        }, [market]);

        const formatTime = (time: string) => {
            if (!time) return "";
            const [hours, minutes] = time.split(":");
            const h = parseInt(hours, 10);
            const period = h >= 12 ? "PM" : "AM";
            const formattedH = h % 12 || 12;
            return `${formattedH}:${minutes} ${period}`;
        };

        const handleSubmit = async () => {
            if (!name || !openTime || !closeTime) return alert("All fields required");

            const formattedOpen = formatTime(openTime);
            const formattedClose = formatTime(closeTime);

            if (market) {
                // UPDATE
                await update(ref(db, `markets/${market.id}`), {
                    name: name.toUpperCase(),
                    openTime: formattedOpen,
                    closeTime: formattedClose,
                });
                setEditingMarket(null);
            } else {
                // ADD NEW
                const newMarketRef = child(ref(db, 'markets'), name.replace(/\s+/g, '').toUpperCase());
                await update(newMarketRef, {
                    name: name.toUpperCase(),
                    openTime: formattedOpen,
                    closeTime: formattedClose,
                    status: 'OPEN',
                    position: markets.length + 1
                });
                setShowAddMarketModal(false);
            }
        };

        return (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-60">
                <div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl w-96 font-sans">
                    <h3 className="text-xl font-bold text-white mb-6">{market ? 'Edit Market' : 'Add New Market'}</h3>

                    <input autoFocus value={name} onChange={e => setName(e.target.value)} placeholder="Market Name (e.g. MILAN DAY)" className="w-full bg-slate-800 text-white p-3 rounded-lg mb-4 border border-slate-700 outline-none focus:border-yellow-500" />

                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                            <label className="text-xs text-slate-500 mb-1 block">Open Time</label>
                            <input
                                type="time"
                                value={openTime}
                                onChange={e => setOpenTime(e.target.value)}
                                className="w-full bg-slate-800 text-white p-3 rounded-lg border border-slate-700 outline-none focus:border-yellow-500 scheme-dark"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-slate-500 mb-1 block">Close Time</label>
                            <input
                                type="time"
                                value={closeTime}
                                onChange={e => setCloseTime(e.target.value)}
                                className="w-full bg-slate-800 text-white p-3 rounded-lg border border-slate-700 outline-none focus:border-yellow-500 scheme-dark"
                            />
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <button onClick={() => market ? setEditingMarket(null) : setShowAddMarketModal(false)} className="flex-1 bg-slate-800 text-white py-3 rounded-xl font-bold hover:bg-slate-700">Cancel</button>
                        <button onClick={handleSubmit} className="flex-1 bg-yellow-500 text-slate-900 py-3 rounded-xl font-bold hover:bg-yellow-400">{market ? 'Save Changes' : 'Add Market'}</button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {showAddMarketModal && <MarketModal />}
            {editingMarket && <MarketModal market={editingMarket} />}
            <div className="flex justify-between items-center flex-wrap gap-4">
                <h2 className="text-3xl font-bold text-white">Game Management</h2>
                <button
                    onClick={() => setShowAddMarketModal(true)}
                    className="bg-yellow-500 text-slate-900 px-6 py-2 rounded-xl font-bold hover:bg-yellow-400 transition-colors"
                >
                    + Add New Market
                </button>
            </div>

            <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-x-auto">
                <table className="w-full text-left min-w-[600px]">
                    <thead className="bg-slate-900 text-slate-400 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4 w-10"></th>
                            <th className="px-6 py-4">S.No</th>
                            <th className="px-6 py-4">Market Name</th>
                            <th className="px-6 py-4">Open Time</th>
                            <th className="px-6 py-4">Close Time</th>
                            <th className="px-6 py-4 text-center">Status</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700 text-white">
                        {markets.length === 0 ? (
                            <tr><td colSpan={7} className="text-center p-8 text-slate-500">No Markets Found.</td></tr>
                        ) : markets.map((market, idx) => (
                            <tr
                                key={market.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, idx)}
                                onDragOver={(e) => handleDragOver(e, idx)}
                                onDragEnd={handleDragEnd}
                                className={`transition-colors cursor-move ${draggedIndex === idx ? 'opacity-50 bg-slate-700' : 'hover:bg-slate-700/50'}`}
                            >
                                <td className="px-4 py-4 text-slate-500">
                                    <div className="flex flex-col gap-0.5 items-center justify-center opacity-40">
                                        <div className="flex gap-1"><div className="w-1 h-1 bg-white rounded-full"></div><div className="w-1 h-1 bg-white rounded-full"></div></div>
                                        <div className="flex gap-1"><div className="w-1 h-1 bg-white rounded-full"></div><div className="w-1 h-1 bg-white rounded-full"></div></div>
                                        <div className="flex gap-1"><div className="w-1 h-1 bg-white rounded-full"></div><div className="w-1 h-1 bg-white rounded-full"></div></div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-500">{idx + 1}</td>
                                <td className="px-6 py-4 font-bold">{market.name}</td>
                                <td className="px-6 py-4 text-green-400">{market.openTime}</td>
                                <td className="px-6 py-4 text-red-400">{market.closeTime}</td>
                                <td className="px-6 py-4 text-center">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleToggleStatus(market.id, market.status) }}
                                        className={`px-3 py-1 rounded-full text-xs font-bold ${market.status === 'OPEN' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                                            }`}>
                                        {market.status}
                                    </button>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-2 justify-center">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setEditingMarket(market) }}
                                            className="bg-blue-600 hover:bg-blue-500 text-xs font-bold px-3 py-1 rounded transition-colors"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleToggleStatus(market.id, market.status) }}
                                            className={`text-xs font-bold px-3 py-1 rounded border transition-colors ${market.status === 'OPEN' ? 'border-red-500 text-red-400 hover:bg-red-500/10' : 'border-green-500 text-green-400 hover:bg-green-500/10'}`}
                                        >
                                            {market.status === 'OPEN' ? 'Close' : 'Open'}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
