"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar({ onClose }: { onClose?: () => void }) {
    const pathname = usePathname();

    const NavButton = ({ label, href, icon, notificationCount }: { label: string, href: string, icon: string, notificationCount?: number }) => {
        const isActive = pathname === href || (href !== '/admin' && pathname.startsWith(href));
        return (
            <Link href={href} onClick={onClose} className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all text-sm mb-1 ${isActive
                ? 'bg-yellow-500 text-slate-900 font-bold shadow-lg shadow-yellow-500/20'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}>
                <div className="flex items-center gap-3">
                    <span className="text-lg">{icon}</span>
                    {label}
                </div>
                {notificationCount ? (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {notificationCount}
                    </span>
                ) : null}
            </Link>
        );
    };

    return (
        <div className="w-64 bg-slate-900 border-r border-slate-800 text-white flex flex-col h-screen overflow-y-auto">
            <div className="p-6 flex justify-between items-center sticky top-0 bg-slate-900 z-10 border-b border-slate-800/50">
                <div>
                    <Link href="/admin">
                        <h1 className="text-2xl font-bold text-yellow-500 tracking-wider cursor-pointer">MAHADEV<br />MATKA</h1>
                    </Link>
                    <p className="text-xs text-slate-500 mt-1">ADMIN CONSOLE</p>
                </div>
                {onClose && <button onClick={onClose} className="md:hidden text-slate-400">✕</button>}
            </div>

            <nav className="flex-1 px-4 py-6 space-y-1">
                <NavButton label="Dashboard" href="/admin" icon="📊" />
                <NavButton label="User Management" href="/admin/users" icon="👥" />
                <NavButton label="Game Management" href="/admin/markets" icon="🎮" />
                <NavButton label="Declare Result" href="/admin/results" icon="📢" />
                <NavButton label="Withdrawals" href="/admin/withdrawals" icon="💰" />
                <NavButton label="Support Chats" href="/admin/chats" icon="💬" />
                <NavButton label="Fund Requests" href="/admin/fund-requests" icon="🖼️" />

                <div className="pt-4 border-t border-slate-800 mt-4 mb-2 opacity-50 text-xs font-bold px-4 uppercase tracking-wider">Reports</div>
                <NavButton label="Profit/Loss" href="/admin/reports/profit-loss" icon="⇄" />
                <NavButton label="Winning Details" href="/admin/reports/winning" icon="🕑" />
                <NavButton label="Customer Sell" href="/admin/reports/sell" icon="○" />
                <NavButton label="Live Bets" href="/admin/bets" icon="▦" />

                <div className="pt-4 border-t border-slate-800 mt-4 mb-2 opacity-50 text-xs font-bold px-4 uppercase tracking-wider">Content</div>
                <NavButton label="Notice Board" href="/admin/notification" icon="🔔" />
                <NavButton label="Games & Numbers" href="/admin/games-numbers" icon="🔢" />
                <NavButton label="Prediction" href="/admin/predictions" icon="🏆" />
                <NavButton label="Image Slider" href="/admin/slider" icon="🖼️" />

                <div className="pt-4 border-t border-slate-800 mt-4 mb-2 opacity-50 text-xs font-bold px-4 uppercase tracking-wider">System</div>
                <NavButton label="Wallet Manager" href="/admin/wallet" icon="💳" />
                <NavButton label="Fund Requests" href="/admin/fund-requests" icon="💸" />
                <NavButton label="Settings" href="/admin/settings" icon="⚙️" />
            </nav>

            <div className="p-4 border-t border-slate-800 sticky bottom-0 bg-slate-900">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-slate-900 font-bold">A</div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-semibold truncate">Admin User</p>
                        <button onClick={() => {
                            localStorage.removeItem('admin_auth');
                            window.location.href = '/admin/login';
                        }} className="text-xs text-red-400 hover:text-red-300">Log Out</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
