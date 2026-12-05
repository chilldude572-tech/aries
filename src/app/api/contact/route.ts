import { NextResponse } from 'next/server';
import { validateContact, type ContactInput } from '@/lib/contact/validate';
import { sendEnquiry } from '@/lib/contact/send';
export async function POST(req: Request) {
  let b: Partial<ContactInput>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  const v: ContactInput = { name: String(b.name ?? ''), email: String(b.email ?? ''), company: String(b.company ?? ''), projectType: String(b.projectType ?? ''), budget: String(b.budget ?? ''), message: String(b.message ?? ''), website: String(b.website ?? '') };
  if (v.website) return NextResponse.json({ ok: true }); // honeypot: bots get a silent success
  const errors = validateContact(v);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });
  const r = await sendEnquiry(v);
  if (r.ok) return NextResponse.json({ ok: true });
  const nc = r.reason === 'not_configured';
  return NextResponse.json({ error: nc ? 'The form is not configured yet. Please email directly.' : 'Sending failed. Please try again or email directly.' }, { status: nc ? 503 : 502 });
}
