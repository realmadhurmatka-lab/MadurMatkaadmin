"use client";
import React, { useState, useEffect } from 'react';
import { ref, onValue, update } from "firebase/database";
import { db } from "../../lib/firebase";

type User = {
    id: string;
    name: string;
    phone?: string;
    email?: string;
    wallet_balance: number;
    created_at?: number;
    status?: 'active' | 'inactive';
};

export default function UserManagementPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    const [editingBalance, setEditingBalance] = useState<{ id: string, name: string, balance: number } | null>(null);
    const [newBalanceValue, setNewBalanceValue] = useState("");

    useEffect(() => {
        const usersRef = ref(db, 'users');
        const unsubscribe = onValue(usersRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const usersList = Object.keys(data).map(key => ({
                    id: key,
                    ...data[key]
                }));
                // Sort by created_at descending if exists
                usersList.sort((a, b) => (b.created_at || 0) - (a.created_at || 0));
                setUsers(usersList);
            } else {
                setUsers([]);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const handleUpdateBalance = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingBalance) return;
        const balance = parseFloat(newBalanceValue);
        if (isNaN(balance)) return alert("Please enter a valid number");

        try {
            await update(ref(db, `users/${editingBalance.id}`), { wallet_balance: balance });
            setEditingBalance(null);
            setNewBalanceValue("");
        } catch (error) {
            alert("Failed to update balance");
        }
    };

    const handleToggleStatus = async (userId: string, currentStatus: string | undefined) => {
        const nextStatus = currentStatus === 'inactive' ? 'active' : 'inactive';
        try {
            await update(ref(db, `users/${userId}`), { status: nextStatus });
        } catch (error) {
            alert("Failed to update status");
        }
    };

    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const [regPhone, setRegPhone] = useState("");
    const [regPassword, setRegPassword] = useState("");
    const [regName, setRegName] = useState("");
    const [regLoading, setRegLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!regPhone || !regPassword) return alert("Phone and Password are required");

        setRegLoading(true);
        try {
            const res = await fetch('/api/admin/register-user', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: regPhone, password: regPassword, name: regName })
            });
            const data = await res.json();
            if (data.success) {
                alert("User Registered Successfully");
                setShowRegisterModal(false);
                setRegPhone("");
                setRegPassword("");
                setRegName("");
            } else {
                alert("Error: " + data.error);
            }
        } catch (error) {
            alert("Failed to register user");
        } finally {
            setRegLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-white">User Management</h2>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setShowRegisterModal(true)}
                        className="bg-yellow-500 hover:bg-yellow-400 text-slate-900 px-4 py-2 rounded-lg font-bold transition-colors"
                    >
                        + Register User
                    </button>
                    <span className="bg-slate-800 text-slate-400 px-4 py-2 rounded-lg">{users.length} Users</span>
                </div>
            </div>

            {/* Registration Modal */}
            {showRegisterModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-800 border border-slate-700 p-8 rounded-2xl w-full max-w-md space-y-6 shadow-2xl">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-bold text-white">Register New User</h3>
                            <button onClick={() => setShowRegisterModal(false)} className="text-slate-400 hover:text-white">✕</button>
                        </div>
                        <form onSubmit={handleRegister} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-slate-400 text-xs uppercase font-bold">Phone Number</label>
                                <input
                                    type="text"
                                    placeholder="10 digit phone number"
                                    className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-white outline-none focus:border-yellow-500"
                                    value={regPhone}
                                    onChange={(e) => setRegPhone(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-slate-400 text-xs uppercase font-bold">Password</label>
                                <input
                                    type="password"
                                    placeholder="Minimum 6 characters"
                                    className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-white outline-none focus:border-yellow-500"
                                    value={regPassword}
                                    onChange={(e) => setRegPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-slate-400 text-xs uppercase font-bold">Name (Optional)</label>
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-white outline-none focus:border-yellow-500"
                                    value={regName}
                                    onChange={(e) => setRegName(e.target.value)}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={regLoading}
                                className="w-full bg-yellow-500 hover:bg-yellow-400 disabled:bg-slate-700 text-slate-900 py-3 rounded-xl font-bold transition-colors mt-4"
                            >
                                {regLoading ? "Registering..." : "Create User"}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Balance Modal */}
            {editingBalance && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-800 border border-slate-700 p-8 rounded-2xl w-full max-w-sm space-y-6 shadow-2xl">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-bold text-white">Update Balance</h3>
                            <button onClick={() => setEditingBalance(null)} className="text-slate-400 hover:text-white">✕</button>
                        </div>
                        <p className="text-slate-400 text-sm">Update wallet balance for <span className="text-white font-bold">{editingBalance.name}</span></p>
                        <form onSubmit={handleUpdateBalance} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-slate-400 text-xs uppercase font-bold">New Balance (₹)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-white outline-none focus:border-yellow-500"
                                    value={newBalanceValue}
                                    onChange={(e) => setNewBalanceValue(e.target.value)}
                                    autoFocus
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-yellow-500 hover:bg-yellow-400 text-slate-900 py-3 rounded-xl font-bold transition-colors mt-4"
                            >
                                Update Balance
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-x-auto">
                <table className="w-full text-left min-w-[800px]">
                    <thead className="bg-slate-900 text-slate-400 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Name</th>
                            <th className="px-6 py-4">Phone</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-center">Balance</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700 text-white">
                        {users.length === 0 ? (
                            <tr><td colSpan={5} className="text-center p-8 text-slate-500">No Users Found</td></tr>
                        ) : users.map((user) => (
                            <tr key={user.id} className="hover:bg-slate-700/50 transition-colors">
                                <td className="px-6 py-4 font-bold">{user.name}</td>
                                <td className="px-6 py-4 text-slate-300 font-mono text-sm leading-tight">
                                    {user.phone ? (
                                        user.phone
                                    ) : user.email ? (
                                        <div className="flex flex-col">
                                            <span>{user.email.split('@')[0].match(/^\d{10}$/) ? `+91${user.email.split('@')[0]}` : user.email}</span>
                                            {user.email.includes('@') && <span className="text-[10px] text-slate-500 lowercase">{user.email}</span>}
                                        </div>
                                    ) : (
                                        <span className="text-slate-500 italic">No Number</span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => handleToggleStatus(user.id, user.status)}
                                        className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${user.status === 'inactive'
                                                ? 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white'
                                                : 'bg-green-500/10 text-green-500 border border-green-500/20 hover:bg-green-500 hover:text-white'
                                            }`}
                                    >
                                        {user.status === 'inactive' ? 'Inactive' : 'Active'}
                                    </button>
                                </td>
                                <td className="px-6 py-4 text-center text-green-400 font-bold">₹{user.wallet_balance}</td>
                                <td className="px-6 py-4 text-center">
                                    <button
                                        onClick={() => {
                                            setEditingBalance({ id: user.id, name: user.name, balance: user.wallet_balance });
                                            setNewBalanceValue(user.wallet_balance.toString());
                                        }}
                                        className="text-yellow-500 hover:text-yellow-400 text-sm font-bold bg-yellow-500/10 px-4 py-2 rounded-lg transition-all"
                                    >
                                        Edit Balance
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
