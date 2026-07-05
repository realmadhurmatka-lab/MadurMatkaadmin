"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ref, get, child } from "firebase/database";
import { db } from "../../lib/firebase";

export default function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const dbRef = ref(db);
            const snapshot = await get(child(dbRef, `admin_settings/admins`));

            if (snapshot.exists()) {
                const admins = snapshot.val();
                let isAuthenticated = false;

                // Loop through admins to find match
                // Structure seems to be: admins: { "1": { userName: "...", password: "..." } }
                Object.values(admins).forEach((admin: any) => {
                    if (admin.userName === username && admin.password === password) {
                        isAuthenticated = true;
                    }
                });

                if (isAuthenticated) {
                    // Set auth state (localStorage for simplicity)
                    localStorage.setItem('admin_auth', 'true');
                    localStorage.setItem('admin_user', username);
                    router.push('/admin');
                } else {
                    setError('Invalid Username or Password');
                }
            } else {
                setError('Admin configuration not found.');
            }
        } catch (err) {
            console.error(err);
            setError('Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans text-slate-200">
            <div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl w-full max-w-md shadow-2xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-yellow-500 tracking-wider">MAHADEVMATKA</h1>
                    <p className="text-slate-500 mt-2">Admin Control Panel</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl mb-6 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold mb-2 text-slate-400">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white focus:border-yellow-500 outline-none transition-colors"
                            placeholder="Enter admin username"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold mb-2 text-slate-400">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white focus:border-yellow-500 outline-none transition-colors"
                            placeholder="Enter password"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold py-4 rounded-xl transition-all shadow-lg shadow-yellow-500/20 ${loading ? 'opacity-70 cursor-wait' : ''}`}
                    >
                        {loading ? 'Verifying...' : 'LOGIN TO DASHBOARD'}
                    </button>
                </form>

                <div className="mt-8 text-center text-xs text-slate-600">
                    &copy; 2026 Mahadev Matka. Protected Area.
                </div>
            </div>
        </div>
    );
}
