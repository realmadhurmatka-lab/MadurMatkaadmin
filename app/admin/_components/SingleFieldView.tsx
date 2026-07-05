"use client";
import React, { useState } from 'react';
import { ref, push } from "firebase/database";
import { db } from "../../lib/firebase";

export default function SingleFieldView({ title, placeholder, dbNode }: { title: string, placeholder: string, dbNode: string }) {
    const [value, setValue] = useState('');
    const handleSubmit = async () => {
        if (!value) return;
        await push(ref(db, dbNode), { value, timestamp: Date.now() });
        alert('Saved!');
        setValue('');
    };
    return (
        <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-white mb-6">{title}</h2>
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                <input className="w-full bg-slate-900 text-white p-4 rounded-xl border border-slate-600 mb-4" placeholder={placeholder} value={value} onChange={e => setValue(e.target.value)} />
                <button onClick={handleSubmit} className="w-full bg-yellow-500 text-slate-900 py-3 rounded-xl font-bold hover:bg-yellow-400">Save {title}</button>
            </div>
        </div>
    );
}
