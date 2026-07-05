"use client";
import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Sidebar from './_components/Sidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        // Bypass auth check for login page
        if (pathname === '/admin/login') {
            setAuthorized(true);
            return;
        }

        const auth = localStorage.getItem('admin_auth');
        if (!auth) {
            router.push('/admin/login');
        } else {
            setAuthorized(true);
        }
    }, [pathname, router]);

    if (!authorized) return null; // or a loading spinner

    // If login page, render full screen without dashboard layout
    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    return (
        <div className="flex min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-yellow-500/30">
            {/* Sidebar Desktop */}
            <div className="hidden md:block fixed left-0 top-0 h-full z-40">
                <Sidebar />
            </div>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 md:hidden" onClick={() => setIsSidebarOpen(false)}>
                    <div className="w-64 h-full bg-slate-900" onClick={e => e.stopPropagation()}>
                        <Sidebar onClose={() => setIsSidebarOpen(false)} />
                    </div>
                </div>
            )}

            <main className="flex-1 transition-all duration-300 md:ml-64 w-full">
                {/* Mobile Header */}
                <header className="md:hidden flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800 sticky top-0 z-30">
                    <button onClick={() => setIsSidebarOpen(true)} className="text-2xl text-white">☰</button>
                    <span className="text-yellow-500 font-bold tracking-widest">MAHADEV MATKA</span>
                    <div className="w-8"></div>
                </header>

                <div className="p-4 md:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
