import type { ContactInput } from './validate';
// Swap this file to change provider (SMTP, Formspree, Postmark...). The form and API route stay the same.
export async function sendEnquiry(v: ContactInput): Promise<{ ok: boolean; reason?: 'not_configured' | 'failed' }> {
  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return { ok: false, reason: 'not_configured' };
  const text = `Name: ${v.name}\nEmail: ${v.email}\nCompany: ${v.company || '-'}\nType: ${v.projectType}\nBudget: ${v.budget || '-'}\n\n${v.message}`;
  const res = await fetch('https://api.resend.com/emails', { method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.CONTACT_FROM_EMAIL ?? 'ARIES <onboarding@resend.dev>', to: [to], reply_to: v.email, subject: `New enquiry: ${v.projectType} (${v.name})`, text }) });
  return res.ok ? { ok: true } : { ok: false, reason: 'failed' };
}
