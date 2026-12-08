'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '@/data/site';
import { Logo } from './Logo';

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (open) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  const cur = (h: string) => (path === h || (h !== '/' && path.startsWith(h)) ? 'page' : undefined);

  return (
    <>
      <header className="header">
        <div className="wrap">
          <Link href="/" aria-label="ARIES home" onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <nav className="nav" aria-label="Main">
            {site.nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={cur(n.href)}>
                {n.label}
              </Link>
            ))}
            <Link href={site.cta.href} className="btn solid">
              {site.cta.label}
            </Link>
          </nav>

          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? '✕ Close' : '☰ Menu'}
          </button>
        </div>
      </header>

      {open && (
        <div id="mobile-nav" className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <nav className="mobile-links">
            <Link href="/" onClick={() => setOpen(false)}>
              <span>Home</span>
              <span className="num">00</span>
            </Link>
            {site.nav.map((n, idx) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
                <span>{n.label}</span>
                <span className="num">0{idx + 1}</span>
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)}>
              <span>Contact</span>
              <span className="num">0{site.nav.length + 1}</span>
            </Link>
          </nav>

          <div style={{ display: 'grid', gap: '1rem', paddingTop: '1.5rem' }}>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn solid"
              onClick={() => setOpen(false)}
            >
              Chat on WhatsApp ({site.phoneDisplay})
            </a>
            <p className="mono muted" style={{ textAlign: 'center' }}>
              {site.email} · {site.handle}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
