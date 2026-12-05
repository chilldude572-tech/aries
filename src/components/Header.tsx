'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '@/data/site';
import { Logo } from './Logo';
export function Header() {
  const path = usePathname(); const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const cur = (h: string) => (path.startsWith(h) ? 'page' : undefined);
  return (
    <header className="header"><div className="wrap">
      <Link href="/" aria-label="ARIES home"><Logo /></Link>
      <nav className="nav" aria-label="Main">
        {site.nav.map((n) => <Link key={n.href} href={n.href} aria-current={cur(n.href)}>{n.label}</Link>)}
        <Link href={site.cta.href} className="btn solid">{site.cta.label}</Link>
      </nav>
      <button className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </div>
    {open && <nav id="mobile-nav" className="mobile" aria-label="Mobile">
      {site.nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}<Link href={site.cta.href}>{site.cta.label}</Link></nav>}
    </header>);
}
