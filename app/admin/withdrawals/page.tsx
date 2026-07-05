"use client";
import React, { useState, useEffect } from 'react';
import { ref, onValue } from "firebase/database";
import { db } from "../../lib/firebase";

type Withdrawal = {
    id: string;
    userId: string;
    amount: number;
    method: string;
    status: 'pending' | 'approved' | 'rejected';
    requested_at: number;
    userName?: string;
};

export default function WithdrawalsPage() {
    const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);

    useEffect(() => {
        onValue(ref(db, 'withdrawals'), (snap) => {
            const data = snap.val();
            if (data) setWithdrawals(Object.values(data));
        });
    }, []);

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Withdrawals</h2>
            <div className="grid gap-4">
                {withdrawals.map((w: any) => (
                    <div key={w.id} className="bg-slate-800 p-4 rounded-xl flex justify-between items-center">
                        <div>
                            <p className="font-bold text-white">UserID: {w.userId}</p>
                            <p className="text-sm text-slate-400">{new Date(w.requested_at).toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xl font-bold text-green-400">₹{w.amount}</p>
                            <span className="text-xs bg-slate-700 px-2 py-1 rounded text-white">{w.status}</span>
                        </div>
                    </div>
                ))}
                {withdrawals.length === 0 && <p className="text-slate-500">No requests.</p>}
            </div>
        </div>
    );
}
