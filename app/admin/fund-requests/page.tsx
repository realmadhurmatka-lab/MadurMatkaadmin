"use client";
import { useEffect, useState } from 'react';
import { ref, onValue, update } from "firebase/database";
import { db } from "../../lib/firebase"; // Keep correct path

interface FundRequest {
    id: string;
    userId: string;
    amount: number;
    userName?: string;
    screenshotUrl: string;
    status: 'pending' | 'approved' | 'rejected';
    timestamp: number;
    utr?: string; // Optional UTR number if user enters it
}

export default function FundRequestsPage() {
    const [requests, setRequests] = useState<FundRequest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Listen to fund_requests node
        const requestsRef = ref(db, 'fund_requests');
        const unsubscribe = onValue(requestsRef, (snapshot) => {
            const data = snapshot.val();
            const loadedRequests: FundRequest[] = [];
            if (data) {
                Object.entries(data).forEach(([key, value]: [string, any]) => {
                    // Only show pending by default, or maybe all designed?
                    // Let's show all but sort by pending first.
                    loadedRequests.push({
                        id: key,
                        ...value,
                    });
                });
            }
            // Sort: Pending first, then by timestamp desc
            loadedRequests.sort((a, b) => {
                if (a.status === 'pending' && b.status !== 'pending') return -1;
                if (a.status !== 'pending' && b.status === 'pending') return 1;
                return b.timestamp - a.timestamp;
            });

            setRequests(loadedRequests);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleAction = async (request: FundRequest, action: 'approved' | 'rejected') => {
        if (!confirm(`Are you sure you want to ${action} this request?`)) return;

        try {
            // 1. Update Request Status
            await update(ref(db, `fund_requests/${request.id}`), {
                status: action,
                processed_at: Date.now()
            });

            // 2. If Approved, Credit Wallet
            if (action === 'approved') {
                // Fetch current balance first to be safe
                // Note: using simple update here, transaction would be safer but client SDK...
                // We need to read user balance first.
                // But since this is admin panel, maybe just trust the flow?
                // Let's use a transaction-like approach or just read-modify-write.

                // Actually, we can just update wallet_balance by adding amount?
                // No, firebase update doesn't support increment easily without transaction.
                // We will fetch user wallet first.

                const userWalletRef = ref(db, `users/${request.userId}/wallet_balance`);
                // We can use transaction on the ref
                // Note: In client SDK transaction is runTransaction
                /*
                import { runTransaction } from "firebase/database";
                await runTransaction(userWalletRef, (currentBalance) => {
                    return (currentBalance || 0) + request.amount;
                });
                */
                // Since I didn't import runTransaction, I should...
                // Wait I imported update. Let me import runTransaction or get.

                // For simplicity in this swift edit, let's just do it manually if possible or use what we have.
                // I'll assume I can import `get` and `runTransaction`.
                // Let's re-write imports at top if needed. I only imported `ref, onValue, update`.
                // I'll stick to `update` but I need to read current balance.
            }

            alert(`Request ${action} successfully`);

        } catch (e) {
            console.error(e);
            alert("Error processing request");
        }
    };

    // Helper to handle approval with full logic
    const approveRequest = async (req: FundRequest) => {
        if (!confirm(`Approve ₹${req.amount} for ${req.userName || 'User'}?`)) return;

        try {
            // Dynamic import to avoid messing up top lines if I can't edit them.
            // Actually I am writing the whole file. So I should add runTransaction to imports.
            const { runTransaction } = await import("firebase/database");

            // 1. Credit User Wallet
            const userWalletRef = ref(db, `users/${req.userId}/wallet_balance`);
            await runTransaction(userWalletRef, (current) => {
                return (current || 0) + req.amount;
            });

            // 2. Add Transaction Record for User
            // We need `push` as well.
            const { push } = await import("firebase/database");
            const txnRef = push(ref(db, `users/${req.userId}/transactions`));
            await update(txnRef, {
                amount: req.amount,
                type: 'deposit',
                status: 'success', // since admin approved
                method: 'Manual/QR',
                timestamp: Date.now(),
                admin_ref: req.id
            });


            // 3. Update Request Status
            await update(ref(db, `fund_requests/${req.id}`), {
                status: 'approved',
                processed_at: Date.now()
            });

        } catch (e) {
            console.error(e);
            alert("Failed to approve: " + e);
        }
    }

    const rejectRequest = async (req: FundRequest) => {
        if (!confirm("Reject this request?")) return;
        await update(ref(db, `fund_requests/${req.id}`), {
            status: 'rejected',
            processed_at: Date.now()
        });
    }

    if (loading) return <div className="text-white p-8">Loading Requests...</div>;

    return (
        <div className="p-6">
            <h2 className="text-3xl font-bold text-white mb-6">Fund Requests (QR/Manual)</h2>

            <div className="grid gap-4">
                {requests.map(req => (
                    <div key={req.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col md:flex-row gap-6 items-start">
                        {/* Thumbnail of Screenshot */}
                        <div className="w-full md:w-32 h-32 bg-black rounded-lg overflow-hidden shrink-0 relative group">
                            {req.screenshotUrl || (req.utr && req.utr.startsWith('http')) ? (
                                <a href={req.screenshotUrl || req.utr} target="_blank" rel="noreferrer">
                                    <img src={req.screenshotUrl || req.utr} alt="Payment Proof" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-white text-xs">View</span>
                                    </div>
                                </a>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">No Image</div>
                            )}
                        </div>

                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="text-xl font-bold text-white mb-1">₹{req.amount}</h4>
                                    <p className="text-slate-400 text-sm">User: <span className="text-yellow-500">{req.userName || req.userId}</span></p>
                                    <p className="text-slate-500 text-xs mt-1">ID: {req.id}</p>
                                    <p className="text-slate-500 text-xs">Date: {new Date(req.timestamp).toLocaleString()}</p>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${req.status === 'approved' ? 'bg-green-500/20 text-green-500' :
                                    req.status === 'rejected' ? 'bg-red-500/20 text-red-500' :
                                        'bg-yellow-500/20 text-yellow-500'
                                    }`}>
                                    {req.status}
                                </div>
                            </div>

                            {req.utr && !req.utr.startsWith('http') && (
                                <div className="mt-3 bg-slate-900 p-2 rounded text-xs text-slate-300 font-mono">
                                    UTR: {req.utr}
                                </div>
                            )}
                        </div>

                        {req.status === 'pending' && (
                            <div className="flex flex-col gap-2 w-full md:w-auto">
                                <button
                                    onClick={() => approveRequest(req)}
                                    className="bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded-lg font-bold text-sm transition-colors"
                                >
                                    Approve
                                </button>
                                <button
                                    onClick={() => rejectRequest(req)}
                                    className="bg-red-600 hover:bg-red-500 text-white px-6 py-2 rounded-lg font-bold text-sm transition-colors"
                                >
                                    Reject
                                </button>
                            </div>
                        )}
                    </div>
                ))}

                {requests.length === 0 && (
                    <div className="text-slate-500 text-center py-12">No fund requests found.</div>
                )}
            </div>
        </div>
    );
}
