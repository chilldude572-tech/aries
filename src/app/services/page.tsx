import type { Metadata } from 'next';
import { services } from '@/data/services';
import { Button } from '@/components/Button';
export const metadata: Metadata = { title: 'Services', description: 'Web design and development, brand identity, digital creative and AI workflow solutions from ARIES.' };
export default function Services() {
  return (<div className="wrap section" style={{ paddingTop: 'var(--space-4)' }}>
    <h1 className="display">Services</h1>
    <div style={{ marginTop: 'var(--space-4)' }}>{services.map((s) => (<section key={s.slug} className="svc" aria-labelledby={`s-${s.slug}`}>
      <div><h2 id={`s-${s.slug}`} style={{ fontSize: 'var(--fs-h3)' }}>{s.title}</h2><p className="muted" style={{ marginTop: '1rem' }}>{s.value}</p></div>
      <div><p className="small muted">Deliverables</p><ul>{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul></div>
      <div><Button href={`/contact?type=${encodeURIComponent(s.title)}`}>Enquire about this</Button></div></section>))}</div></div>);
}
