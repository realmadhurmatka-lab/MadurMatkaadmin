"use client";
import React, { useEffect, useState } from 'react';
import { ref, update, onValue } from "firebase/database";
import { db } from "../../lib/firebase";

export default function SettingsPage() {
    const [upiId, setUpiId] = useState("");
    const [qrUpiId, setQrUpiId] = useState(""); // New field for QR specific UPI
    const [merchantName, setMerchantName] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [fcmServerKey, setFcmServerKey] = useState("");
    const [imbToken, setImbToken] = useState("");
    const [ninzaUrl, setNinzaUrl] = useState("");
    const [ninzaToken, setNinzaToken] = useState("");
    const [ninzaSenderId, setNinzaSenderId] = useState("");
    const [appVersionCode, setAppVersionCode] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const settingsRef = ref(db, 'admin_settings');
        const unsubscribe = onValue(settingsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                if (data.upi) {
                    setUpiId(data.upi.id || "");
                    setQrUpiId(data.upi.qrId || ""); // Fetch QR UPI
                    setMerchantName(data.upi.merchantName || "");
                }
                setContactNumber(data.contact_number || "");
                setFcmServerKey(data.fcm_server_key || "");
                if (data.imb) {
                    setImbToken(data.imb.api_token || "");
                }
                if (data.ninzasms) {
                    setNinzaUrl(data.ninzasms.api_url || "");
                    setNinzaToken(data.ninzasms.auth_token || "");
                    setNinzaSenderId(data.ninzasms.sender_id || "");
                }
                if (data.app_config) {
                    setAppVersionCode(data.app_config.version_code || "");
                }
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleUpdate = async () => {
        try {
            await update(ref(db, 'admin_settings/upi'), {
                id: upiId,
                qrId: qrUpiId, // Save QR UPI
                merchantName: merchantName
            });
            await update(ref(db, 'admin_settings'), {
                contact_number: contactNumber,
                fcm_server_key: fcmServerKey
            });
            await update(ref(db, 'admin_settings/imb'), {
                api_token: imbToken
            });
            await update(ref(db, 'admin_settings/ninzasms'), {
                api_url: ninzaUrl,
                auth_token: ninzaToken,
                sender_id: ninzaSenderId
            });
            await update(ref(db, 'admin_settings/app_config'), {
                version_code: appVersionCode
            });
            alert('Settings Updated Successfully!');
        } catch (error) {
            console.error("Error updating settings:", error);
            alert('Failed to update settings.');
        }
    };

    if (loading) {
        return <div className="text-white">Loading settings...</div>;
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8">Admin Settings</h2>

            <div className="bg-slate-800 p-8 rounded-2xl space-y-6 shadow-xl border border-slate-700">
                <h3 className="text-xl font-semibold text-yellow-500 mb-4">Payment & Contact Details</h3>

                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">Merchant UPI ID (App Intent)</label>
                    <input
                        type="text"
                        placeholder="e.g. merchant@upi"
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">QR Code UPI ID (Manual Scan)</label>
                    <input
                        type="text"
                        placeholder="e.g. merchant.qr@upi"
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors"
                        value={qrUpiId}
                        onChange={(e) => setQrUpiId(e.target.value)}
                    />
                    <p className="text-xs text-slate-400">This UPI ID will be used to generate QR codes for manual payments.</p>
                </div>

                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">Merchant Name</label>
                    <input
                        type="text"
                        placeholder="e.g. My Business Name"
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors"
                        value={merchantName}
                        onChange={(e) => setMerchantName(e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">Contact Number (Support)</label>
                    <input
                        type="tel"
                        placeholder="e.g. +91 9876543210"
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors"
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">IMB API Token</label>
                    <input
                        type="password"
                        placeholder="Enter IMB API Token"
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors"
                        value={imbToken}
                        onChange={(e) => setImbToken(e.target.value)}
                    />
                </div>

                <h3 className="text-xl font-semibold text-yellow-500 mt-10 mb-4">NinzaSMS Configuration</h3>

                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">NinzaSMS API URL</label>
                    <input
                        type="text"
                        placeholder="https://ninzasms.in.net/auth/send_sms"
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors"
                        value={ninzaUrl}
                        onChange={(e) => setNinzaUrl(e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">NinzaSMS Auth Token</label>
                    <input
                        type="password"
                        placeholder="Enter Auth Token"
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors"
                        value={ninzaToken}
                        onChange={(e) => setNinzaToken(e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">NinzaSMS Sender ID</label>
                    <input
                        type="text"
                        placeholder="e.g. 15825"
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors"
                        value={ninzaSenderId}
                        onChange={(e) => setNinzaSenderId(e.target.value)}
                    />
                </div>

                <h3 className="text-xl font-semibold text-yellow-500 mt-10 mb-4">App Configuration</h3>

                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">Current App Version Code (for Updates)</label>
                    <input
                        type="number"
                        placeholder="e.g. 2"
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors"
                        value={appVersionCode}
                        onChange={(e) => setAppVersionCode(e.target.value)}
                    />
                    <p className="text-xs text-slate-400">If the user's app version is lower than this, they will be prompted to update.</p>
                </div>

                <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">FCM Server Key (Firebase Cloud Messaging)</label>
                    <input
                        type="password"
                        placeholder="Enter Server Key from Firebase Console"
                        className="w-full bg-slate-900 p-4 text-white rounded-xl border border-slate-600 focus:border-yellow-500 focus:outline-none transition-colors"
                        value={fcmServerKey}
                        onChange={(e) => setFcmServerKey(e.target.value)}
                    />
                </div>

                <button
                    className="w-full bg-yellow-500 hover:bg-yellow-400 text-slate-900 py-4 rounded-xl font-bold text-lg transition-colors mt-8 shadow-lg"
                    onClick={handleUpdate}
                >
                    Save Changes
                </button>
            </div>
        </div>
    );
}
