import Link from 'next/link';
import { site } from '@/data/site';
import { Logo } from './Logo';

export function Footer() {
  const socials = site.socials.filter((s) => s.url);
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <Logo />
          <p className="muted small" style={{ marginTop: '1rem', maxWidth: '24ch' }}>
            {site.tagline}
          </p>
          <p className="mono muted" style={{ marginTop: '1rem' }}>
            {site.location}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="small" style={{ display: 'grid', gap: '0.6rem', alignContent: 'start' }}>
          <span className="mono" style={{ color: 'var(--amber)' }}>Pages</span>
          <Link href="/">Home</Link>
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact">Contact</Link>
        </nav>

        <div className="small" style={{ display: 'grid', gap: '0.6rem', alignContent: 'start' }}>
          <span className="mono" style={{ color: 'var(--amber)' }}>Socials</span>
          {socials.map((s) => (
            <a key={s.label} href={s.url} rel="noopener noreferrer" target="_blank">
              {s.label}
            </a>
          ))}
        </div>

        <div className="small" style={{ display: 'grid', gap: '0.6rem', alignContent: 'start' }}>
          <span className="mono" style={{ color: 'var(--amber)' }}>Direct Line</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--amber)' }}>
            WhatsApp Chat ↗
          </a>
          <span className="muted" style={{ marginTop: '0.5rem' }}>
            © {new Date().getFullYear()} {site.name} ({site.handle})
          </span>
        </div>
      </div>
    </footer>
  );
}
