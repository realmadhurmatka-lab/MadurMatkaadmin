"use client";
import React, { useState, useEffect } from 'react';
import { ref, onValue, update } from "firebase/database";
import { db } from "../../lib/firebase";

export default function ImageSliderPage() {
    const [urls, setUrls] = useState<string[]>([]);
    const [newUrl, setNewUrl] = useState('');

    useEffect(() => {
        onValue(ref(db, 'app_settings/slider_images'), snap => {
            setUrls(snap.val() || []);
        });
    }, []);

    const addImage = async () => {
        if (!newUrl) return;
        const updated = [...urls, newUrl];
        await update(ref(db, 'app_settings'), { slider_images: updated });
        setNewUrl('');
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Image Slider</h2>
            <div className="bg-slate-800 p-6 rounded-2xl">
                <input value={newUrl} onChange={e => setNewUrl(e.target.value)} placeholder="Paste Image URL" className="w-full bg-slate-900 p-3 rounded-xl text-white border border-slate-600 mb-4" />
                <button onClick={addImage} className="bg-green-600 text-white px-6 py-2 rounded-xl font-bold">Add Image</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {urls.map((url, i) => (
                    <div key={i} className="relative group">
                        <img src={url} className="rounded-xl w-full h-32 object-cover bg-black" />
                        <button onClick={async () => {
                            const n = urls.filter((_, idx) => idx !== i);
                            await update(ref(db, 'app_settings'), { slider_images: n });
                        }} className="absolute top-1 right-1 bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center">×</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
