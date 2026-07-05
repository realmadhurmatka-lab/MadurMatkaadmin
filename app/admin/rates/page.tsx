'use client';

import { useState, useEffect } from 'react';
import { db } from '@/app/lib/firebase';
import { ref, get, set } from 'firebase/database';
// import { toast } from 'react-hot-toast'; // Using alert for now since toast package isn't installed

export default function GameRatesPage() {
    const [loading, setLoading] = useState(true);
    const [rates, setRates] = useState<any>({
        standard: {},
        starline: {},
        jackpot: {},
    });

    useEffect(() => {
        fetchRates();
    }, []);

    const fetchRates = async () => {
        try {
            const ratesRef = ref(db, 'game_rates');
            const snapshot = await get(ratesRef);

            const standardDefault = {
                "Single Digit": "10.00",
                "Red Bracket": "100.00",
                "Jodi Digit": "100.00",
                "Single Pana": "150.00",
                "Double Pana": "300.00",
                "Triple Pana": "700.00",
                "Half Sangam A (Open Digit, Close Pana)": "1100.00",
                "Half Sangam B (Open Pana, Close Digit)": "1100.00",
                "Full Sangam": "12000.00",
            };

            const starlineDefault = {
                "Single Digit": "10.00",
                "Single Pana": "160.00",
                "Double Pana": "320.00",
                "Triple Pana": "1000.00",
            };

            const jackpotDefault = {
                "Jodi Digit": "100.00",
            };

            if (snapshot.exists()) {
                const data = snapshot.val();
                setRates({
                    standard: (data.standard && Object.keys(data.standard).length > 0) ? data.standard : standardDefault,
                    starline: (data.starline && Object.keys(data.starline).length > 0) ? data.starline : starlineDefault,
                    jackpot: (data.jackpot && Object.keys(data.jackpot).length > 0) ? data.jackpot : jackpotDefault,
                });
            } else {
                setRates({
                    standard: standardDefault,
                    starline: starlineDefault,
                    jackpot: jackpotDefault,
                });
            }
        } catch (error) {
            console.error("Error fetching rates:", error);
            alert("Failed to load rates");
        } finally {
            setLoading(false);
        }
    };

    const handleRateChange = (category: string, key: string, value: string) => {
        setRates((prev: any) => ({
            ...prev,
            [category]: {
                ...prev[category],
                [key]: value,
            },
        }));
    };

    const saveRates = async () => {
        setLoading(true);
        try {
            await set(ref(db, 'game_rates'), rates);
            alert("Game rates updated successfully!");
        } catch (error) {
            console.error("Error saving rates:", error);
            alert("Failed to update rates");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="p-8 text-center">Loading game rates...</div>;
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Manage Game Rates</h1>

            <div className="grid gap-8">
                {/* Standard Games */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h2 className="text-lg font-semibold mb-4 text-orange-600 border-b pb-2">
                        Game Win Ratio For All Bids (Standard)
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(rates.standard).map(([key, value]) => (
                            <div key={key} className="flex flex-col">
                                <label className="text-sm text-gray-600 mb-1">{key}</label>
                                <input
                                    type="text"
                                    value={String(value)}
                                    onChange={(e) => handleRateChange('standard', key, e.target.value)}
                                    className="border rounded px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Starline Games */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h2 className="text-lg font-semibold mb-4 text-orange-600 border-b pb-2">
                        King Starline Game Win Ratio
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(rates.starline).map(([key, value]) => (
                            <div key={key} className="flex flex-col">
                                <label className="text-sm text-gray-600 mb-1">{key}</label>
                                <input
                                    type="text"
                                    value={String(value)}
                                    onChange={(e) => handleRateChange('starline', key, e.target.value)}
                                    className="border rounded px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Jackpot Games */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h2 className="text-lg font-semibold mb-4 text-orange-600 border-b pb-2">
                        King Jackpot Game Win Ratio
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(rates.jackpot).map(([key, value]) => (
                            <div key={key} className="flex flex-col">
                                <label className="text-sm text-gray-600 mb-1">{key}</label>
                                <input
                                    type="text"
                                    value={String(value)}
                                    onChange={(e) => handleRateChange('jackpot', key, e.target.value)}
                                    className="border rounded px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 flex justify-end">
                <button
                    onClick={saveRates}
                    disabled={loading}
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-bold shadow-md transition-colors disabled:opacity-50"
                >
                    {loading ? 'Saving...' : 'UPDATE RATES'}
                </button>
            </div>
        </div>
    );
}
