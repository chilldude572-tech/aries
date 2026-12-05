import type { Metadata } from 'next';
import { site } from '@/data/site';
import { ContactForm } from '@/components/ContactForm';
export const metadata: Metadata = { title: 'Contact', description: 'Start a project with ARIES. Share a few details and get a personal reply.' };
export default function Contact() {
  const socials = site.socials.filter((s) => s.url);
  return (<div className="wrap section" style={{ paddingTop: 'var(--space-4)' }}><div className="grid2">
    <div><h1 className="display" style={{ fontSize: 'clamp(2.5rem,6vw,5.5rem)' }}>{site.contact.headline}</h1><p className="muted measure" style={{ margin: '1.5rem 0' }}>{site.contact.text}</p>
      <p><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
      {socials.length > 0 && <p className="small" style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>{socials.map((s) => <a key={s.label} className="link" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</p>}</div>
    <ContactForm /></div></div>);
}
