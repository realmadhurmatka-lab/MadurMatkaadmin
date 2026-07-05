// "use client";

// import React from 'react';

// export default function AdminSuspended() {
//   return (
//     <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 font-sans">
//       <div className="max-w-xl w-full text-center">
//         <div className="mb-8 inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-red-500/10 border border-red-500/20">
//           <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
//             <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
//             <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
//           </svg>
//         </div>
        
//         <h1 className="text-3xl font-black text-white mb-4 uppercase tracking-tight">
//           Admin Panel <span className="text-red-500">Locked</span>
//         </h1>
        
//         <div className="bg-slate-900 border border-white/5 p-6 rounded-2xl mb-6">
//           <p className="text-lg font-bold text-slate-300 mb-2">
//             Developer payment pending.
//           </p>
//           <p className="text-slate-500 text-sm">
//             Access to the administration dashboard has been restricted until all outstanding dues are cleared.
//           </p>
//         </div>
        
//         <p className="text-xs font-bold text-slate-600 uppercase tracking-[0.2em]">
//           Contact Developer for Restoration
//         </p>
//       </div>
//     </div>
//   );
// }


"use client";
import React, { useState, useEffect } from 'react';
import { ref, onValue } from "firebase/database";
import { db } from "../lib/firebase";
import Link from 'next/link';
import {
    Users,
    TrendingUp,
    Wallet,
    Activity,
    ArrowUpRight,
    ArrowDownRight,
    Clock,
    LayoutDashboard,
    Gamepad2,
    ReceiptIndianRupee,
    History
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Legend
} from 'recharts';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalBets: 0,
        totalBetAmount: 0,
        activeMarkets: 0,
        pendingWithdrawals: 0,
        pendingFundRequests: 0,
        totalDeposits: 0,
        totalWithdrawals: 0
    });

    const [chartData, setChartData] = useState<any[]>([]);

    useEffect(() => {
        // Basic Stats
        const unsubscribes: any[] = [];

        // Markets
        unsubscribes.push(onValue(ref(db, 'markets'), (snap) => {
            setStats(prev => ({ ...prev, activeMarkets: snap.size }));
        }));

        // Users
        unsubscribes.push(onValue(ref(db, 'users'), (snap) => {
            setStats(prev => ({ ...prev, totalUsers: snap.size }));
        }));

        // Bets Volume
        unsubscribes.push(onValue(ref(db, 'all_bets'), (snap) => {
            let amount = 0;
            snap.forEach(child => { amount += Number(child.val().points || 0); });
            setStats(prev => ({ ...prev, totalBets: snap.size, totalBetAmount: amount }));
        }));

        // Listen to Fund Requests for Chart & Total Deposits
        unsubscribes.push(onValue(ref(db, 'fund_requests'), (snap) => {
            const data = snap.val();
            let pending = 0;
            let total = 0;
            const dailyAgg: any = {};

            if (data) {
                Object.values(data).forEach((req: any) => {
                    if (req.status === 'pending') pending++;
                    if (req.status === 'approved') {
                        total += Number(req.amount || 0);
                        const date = new Date(req.timestamp).toISOString().split('T')[0];
                        dailyAgg[date] = (dailyAgg[date] || 0) + Number(req.amount || 0);
                    }
                });
            }
            setStats(prev => ({ ...prev, pendingFundRequests: pending, totalDeposits: total }));
            processChartData(dailyAgg, 'deposit');
        }));

        // Listen to Withdrawals for Chart & Total Withdrawals
        unsubscribes.push(onValue(ref(db, 'withdrawals'), (snap) => {
            const data = snap.val();
            let pending = 0;
            let total = 0;
            const dailyAgg: any = {};

            if (data) {
                Object.values(data).forEach((req: any) => {
                    if (req.status === 'pending') pending++;
                    if (req.status === 'approved' || req.status === 'success') {
                        total += Number(req.amount || 0);
                        const date = new Date(req.requested_at || req.timestamp).toISOString().split('T')[0];
                        dailyAgg[date] = (dailyAgg[date] || 0) + Number(req.amount || 0);
                    }
                });
            }
            setStats(prev => ({ ...prev, pendingWithdrawals: pending, totalWithdrawals: total }));
            processChartData(dailyAgg, 'withdrawal');
        }));

        return () => unsubscribes.forEach(unsub => unsub());
    }, []);

    const processChartData = (dailyValues: any, type: 'deposit' | 'withdrawal') => {
        setChartData(prev => {
            const current = [...prev];
            Object.entries(dailyValues).forEach(([date, amount]: [string, any]) => {
                const existing = current.find(d => d.date === date);
                if (existing) {
                    existing[type] = amount;
                } else {
                    current.push({
                        date,
                        deposit: type === 'deposit' ? amount : 0,
                        withdrawal: type === 'withdrawal' ? amount : 0
                    });
                }
            });
            // Sort by date and take last 7 days
            return current.sort((a, b) => a.date.localeCompare(b.date)).slice(-7);
        });
    };

    const StatCard = ({ title, value, icon: Icon, color, detail }: any) => (
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full opacity-10 blur-2xl ${color}`}></div>
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl ${color.replace('bg-', 'bg-')}/20`}>
                    <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
                </div>
                {detail && (
                    <span className="flex items-center text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-lg">
                        <ArrowUpRight className="w-3 h-3 mr-1" /> {detail}
                    </span>
                )}
            </div>
            <div>
                <p className="text-slate-400 text-sm font-medium">{title}</p>
                <h3 className="text-3xl font-black text-white mt-1">
                    {typeof value === 'number' ? value.toLocaleString() : value}
                </h3>
            </div>
        </div>
    );

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-900 border border-slate-700 p-4 rounded-2xl shadow-2xl">
                    <p className="text-slate-400 text-xs mb-2 font-bold">{label}</p>
                    <div className="space-y-1">
                        <p className="text-emerald-400 text-sm flex justify-between gap-4">
                            <span>Deposits:</span>
                            <span className="font-bold">₹{payload[0].value.toLocaleString()}</span>
                        </p>
                        <p className="text-rose-400 text-sm flex justify-between gap-4">
                            <span>Withdrawals:</span>
                            <span className="font-bold">₹{payload[1]?.value.toLocaleString() || 0}</span>
                        </p>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <LayoutDashboard className="w-5 h-5 text-yellow-500" />
                        <span className="text-yellow-500 font-bold uppercase tracking-widest text-xs">Admin Central</span>
                    </div>
                    <h2 className="text-4xl font-black text-white uppercase italic">Mahadev<span className="text-yellow-500">Insights</span></h2>
                    <p className="text-slate-500 mt-2 font-medium">Monitoring platform health and financial flow.</p>
                </div>
                <div className="text-right hidden md:block">
                    <p className="text-slate-500 text-xs font-bold uppercase mb-1">Current Session</p>
                    <div className="flex items-center gap-2 text-white bg-slate-800 px-4 py-2 rounded-2xl border border-slate-700">
                        <Clock className="w-4 h-4 text-emerald-500" />
                        <span className="font-mono text-sm">{new Date().toLocaleTimeString()}</span>
                    </div>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Participants"
                    value={stats.totalUsers}
                    icon={Users}
                    color="bg-blue-500"
                    detail="New Growth"
                />
                <StatCard
                    title="Active Markets"
                    value={stats.activeMarkets}
                    icon={Activity}
                    color="bg-emerald-500"
                />
                <StatCard
                    title="Total Volume"
                    value={`₹${stats.totalBetAmount}`}
                    icon={TrendingUp}
                    color="bg-yellow-500"
                    detail="Live Bets"
                />
                <StatCard
                    title="Total Bets"
                    value={stats.totalBets}
                    icon={Gamepad2}
                    color="bg-purple-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Financial Chart */}
                <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 p-8 rounded-[2.5rem] relative">
                    <div className="flex justify-between items-center mb-10">
                        <div>
                            <h3 className="text-2xl font-black text-white uppercase italic">Financial Stream</h3>
                            <p className="text-slate-500 text-sm font-medium">Daily deposit vs withdrawal trends</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase text-emerald-400">
                                <span className="w-3 h-3 bg-emerald-500 rounded-full"></span> Deposit
                            </div>
                            <div className="flex items-center gap-2 text-xs font-bold uppercase text-rose-400">
                                <span className="w-3 h-3 bg-rose-500 rounded-full"></span> Withdraw
                            </div>
                        </div>
                    </div>

                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorDeposit" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorWithdraw" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis
                                    dataKey="date"
                                    stroke="#475569"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(val) => val.split('-').slice(1).join('/')}
                                />
                                <YAxis
                                    stroke="#475569"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(val) => `₹${val / 1000}k`}
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Area
                                    type="monotone"
                                    dataKey="deposit"
                                    stroke="#10b981"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorDeposit)"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="withdrawal"
                                    stroke="#f43f5e"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorWithdraw)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Vertical Stats & Actions */}
                <div className="space-y-6">
                    <div className="bg-linear-to-br from-indigo-900 to-slate-900 border border-indigo-500/20 p-8 rounded-[2.5rem]">
                        <h4 className="text-indigo-400 text-xs font-black uppercase tracking-widest mb-6">Action Hub</h4>
                        <div className="space-y-4">
                            <Link href="/admin/fund-requests" className="group flex items-center justify-between bg-white/5 hover:bg-emerald-500/10 p-4 rounded-2xl transition-all border border-transparent hover:border-emerald-500/20">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-emerald-500/20 rounded-xl">
                                        <ArrowUpRight className="w-5 h-5 text-emerald-500" />
                                    </div>
                                    <span className="text-white font-bold">Fund Requests</span>
                                </div>
                                <span className="bg-emerald-500 text-white text-[10px] font-black px-2 py-1 rounded-full">{stats.pendingFundRequests}</span>
                            </Link>

                            <Link href="/admin/withdrawals" className="group flex items-center justify-between bg-white/5 hover:bg-rose-500/10 p-4 rounded-2xl transition-all border border-transparent hover:border-rose-500/20">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-rose-500/20 rounded-xl">
                                        <ArrowDownRight className="w-5 h-5 text-rose-500" />
                                    </div>
                                    <span className="text-white font-bold">Withdrawals</span>
                                </div>
                                <span className="bg-rose-500 text-white text-[10px] font-black px-2 py-1 rounded-full">{stats.pendingWithdrawals}</span>
                            </Link>

                            <Link href="/admin/results" className="group flex items-center justify-between bg-white/5 hover:bg-yellow-500/10 p-4 rounded-2xl transition-all border border-transparent hover:border-yellow-500/20">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-yellow-500/20 rounded-xl">
                                        <History className="w-5 h-5 text-yellow-500" />
                                    </div>
                                    <span className="text-white font-bold">Declare Results</span>
                                </div>
                            </Link>
                        </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem]">
                        <h4 className="text-slate-500 text-xs font-black uppercase tracking-widest mb-6">Financial Summary</h4>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-xs font-bold uppercase text-slate-400 mb-2">
                                    <span>Total Cash In</span>
                                    <span className="text-white">₹{stats.totalDeposits.toLocaleString()}</span>
                                </div>
                                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: '70%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs font-bold uppercase text-slate-400 mb-2">
                                    <span>Total Cash Out</span>
                                    <span className="text-white">₹{stats.totalWithdrawals.toLocaleString()}</span>
                                </div>
                                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-rose-500 h-full rounded-full" style={{ width: '45%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Extended Quick Links Overlay */}
            <div className="bg-slate-900/40 p-2 rounded-[2.5rem] border border-white/5 inline-flex items-center gap-1 mx-auto">
                <Link href="/admin/users" className="text-[10px] font-black uppercase tracking-wider text-slate-500 hover:text-white px-6 py-2 rounded-2xl transition-all hover:bg-white/5">Users</Link>
                <Link href="/admin/markets" className="text-[10px] font-black uppercase tracking-wider text-slate-500 hover:text-white px-6 py-2 rounded-2xl transition-all hover:bg-white/5">Markets</Link>
                <Link href="/admin/bets" className="text-[10px] font-black uppercase tracking-wider text-slate-500 hover:text-white px-6 py-2 rounded-2xl transition-all hover:bg-white/5">Live Bets</Link>
                <Link href="/admin/settings" className="text-[10px] font-black uppercase tracking-wider text-slate-500 hover:text-white px-6 py-2 rounded-2xl transition-all hover:bg-white/5">Global Settings</Link>
            </div>
        </div>
    );
}