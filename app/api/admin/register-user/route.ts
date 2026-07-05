import { NextResponse } from 'next/server';
import { adminAuth, adminDb } from '../../../lib/firebase-admin';

export async function POST(request: Request) {
    try {
        const { phone, password, name } = await request.json();

        if (!phone || !password) {
            return NextResponse.json({ error: "Phone and Password are required" }, { status: 400 });
        }

        // 1. Sanitize Phone (Remove all non-digits, then take last 10 digits)
        const cleanPhone = phone.replace(/\D/g, '').slice(-10);

        if (cleanPhone.length !== 10) {
            return NextResponse.json({ error: "Please enter a valid 10-digit phone number" }, { status: 400 });
        }

        const standardizedPhone = `+91${cleanPhone}`;
        const email = `${cleanPhone}@mahadevmatka.com`;

        try {
            const userRecord = await adminAuth.createUser({
                email: email,
                password: password,
                displayName: name || "User",
                phoneNumber: standardizedPhone,
            });

            // 2. Create User in Realtime Database
            await adminDb.ref(`users/${userRecord.uid}`).set({
                name: name || "User",
                phone: standardizedPhone,
                wallet_balance: 0,
                created_at: Date.now(),
            });

            return NextResponse.json({ success: true, uid: userRecord.uid });
        } catch (authError: any) {
            console.error("Auth Error:", authError);
            if (authError.code === 'auth/email-already-exists' || authError.code === 'auth/phone-number-already-exists') {
                return NextResponse.json({ error: "User already exists with this phone number" }, { status: 400 });
            }
            return NextResponse.json({ error: authError.message }, { status: 500 });
        }

    } catch (error: any) {
        console.error("Registration Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
