import Link from 'next/link';
import { site } from '@/data/site';
import { Logo } from './Logo';
export function Footer() {
  const socials = site.socials.filter((s) => s.url);
  return (<footer className="footer"><div className="wrap">
    <div><Logo /><p className="muted small" style={{ marginTop: '1rem' }}>{site.tagline}</p></div>
    <nav aria-label="Footer" className="small" style={{ display: 'grid', gap: '.5rem' }}>{site.nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}<Link href="/contact">Contact</Link></nav>
    <div className="small" style={{ display: 'grid', gap: '.5rem' }}><a href={`mailto:${site.email}`}>{site.email}</a>
      {socials.map((s) => <a key={s.label} href={s.url} rel="noopener noreferrer" target="_blank">{s.label}</a>)}
      <span className="muted">© {new Date().getFullYear()} ARIES®</span></div></div></footer>);
}
