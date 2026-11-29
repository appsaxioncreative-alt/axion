import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase-admin';

export const dynamic = 'force-dynamic';
const clean = (v, n = 2000) => String(v ?? '').trim().slice(0, n);

export async function POST(req) {
  try {
    const b = await req.json();
    if (b.website) return NextResponse.json({ ok: true }); // honeypot
    const name = clean(b.name, 100), email = clean(b.email, 150), phone = clean(b.phone, 30);
    const idea = clean(b.idea);
    if (!name || !idea || (!email && !phone)) return NextResponse.json({ error: 'Name, idea and an email or phone are required.' }, { status: 400 });
    if (email && !/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: 'Enter a valid email.' }, { status: 400 });
    await db().collection('enquiries').add({
      name, email, phone, idea,
      service: clean(b.service, 80), budget: clean(b.budget, 80),
      estimate: b.estimate && typeof b.estimate === 'object' ? b.estimate : null,
      status: 'new', createdAt: new Date(),
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Could not send. Please try again or email us.' }, { status: 500 });
  }
}