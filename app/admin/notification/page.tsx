"use client";
import React, { useState } from 'react';

export default function NotificationPage() {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSend = async () => {
        if (!title || !body) {
            alert("Please enter both title and message.");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch('/api/send-notification', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title, body }),
            });

            const data = await response.json();
            if (data.success) {
                alert(`Notification Sent! Success: ${data.sent}, Failed: ${data.failed}`);
                setTitle("");
                setBody("");
            } else {
                alert(`Failed to send: ${data.error || data.message}`);
            }
        } catch (error) {
            console.error("Error sending notification:", error);
            alert("An error occurred while sending notification.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-4">
            <h2 className="text-3xl font-bold text-white mb-8">Send Notification</h2>

            <div className="bg-slate-800 p-8 rounded-2xl space-y-6 shadow-xl border border-slate-700">
                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">Notification Title</label>
                    <input
                        type="text"
                        placeholder="Enter title (e.g. Special Offer!)"
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">Message Body</label>
                    <textarea
                        placeholder="Enter your message here..."
                        rows={5}
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors resize-none"
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                    />
                </div>

                <button
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-colors mt-8 shadow-lg ${loading ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-yellow-500 hover:bg-yellow-400 text-slate-900'
                        }`}
                    onClick={handleSend}
                    disabled={loading}
                >
                    {loading ? "Sending..." : "Send Notification"}
                </button>

                <p className="text-xs text-slate-500 text-center mt-4">
                    Note: Notifications are sent to all users with valid FCM Tokens.
                </p>
            </div>
        </div>
    );
}
