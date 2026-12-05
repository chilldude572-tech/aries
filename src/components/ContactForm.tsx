'use client';
import { useState } from 'react';
import { site } from '@/data/site';
import { validateContact, type ContactInput, type Errors } from '@/lib/contact/validate';
const empty: ContactInput = { name: '', email: '', company: '', projectType: '', budget: '', message: '', website: '' };
const F = ({ id, label, children, err }: { id: string; label: string; children: React.ReactNode; err?: string }) => (<div className="field"><label htmlFor={id}>{label}</label>{children}{err && <span id={`${id}-e`} className="err">{err}</span>}</div>);
export function ContactForm() {
  const [v, setV] = useState(empty); const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'fail'>('idle'); const [msg, setMsg] = useState('');
  const set = (k: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });
  async function submit(e: React.FormEvent) {
    e.preventDefault(); const errs = validateContact(v); setErrors(errs); if (Object.keys(errs).length) return;
    setState('sending');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { setState('ok'); setV(empty); return; }
      if (data.errors) setErrors(data.errors); setMsg(data.error ?? 'Please check the highlighted fields.'); setState('fail');
    } catch { setMsg('Network error. Check your connection and try again.'); setState('fail'); }
  }
  if (state === 'ok') return <div className="status" role="status"><h3>Message sent.</h3><p className="muted">Thank you. I will reply by email, usually within a few working days.</p></div>;
  const a = (k: keyof ContactInput) => ({ id: k, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-e` : undefined });
  return (<form className="form" onSubmit={submit} noValidate>
    <div className="hp" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} /></label></div>
    <F id="name" label="Full name" err={errors.name}><input {...a('name')} autoComplete="name" value={v.name} onChange={set('name')} /></F>
    <F id="email" label="Email address" err={errors.email}><input {...a('email')} type="email" autoComplete="email" value={v.email} onChange={set('email')} /></F>
    <F id="company" label="Company or brand (optional)"><input {...a('company')} value={v.company} onChange={set('company')} /></F>
    <F id="projectType" label="Project type" err={errors.projectType}><select {...a('projectType')} value={v.projectType} onChange={set('projectType')}><option value="">Select…</option>{site.contact.projectTypes.map((t) => <option key={t}>{t}</option>)}</select></F>
    <F id="budget" label="Budget range (optional)"><select {...a('budget')} value={v.budget} onChange={set('budget')}><option value="">Select…</option>{site.contact.budgets.map((t) => <option key={t}>{t}</option>)}</select></F>
    <F id="message" label="Project description" err={errors.message}><textarea {...a('message')} rows={6} value={v.message} onChange={set('message')} /></F>
    <div aria-live="polite">{state === 'fail' && <p className="status err" role="alert">{msg} <a className="link" href={`mailto:${site.email}`}>Email {site.email}</a></p>}</div>
    <div><button className="btn solid" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send enquiry'}</button></div>
  </form>);
}
