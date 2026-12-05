import type { Metadata } from 'next';
import { Archivo, Instrument_Serif } from 'next/font/google';
import { site } from '@/data/site';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import '@/styles/globals.css';
// Typography: change the fonts here (and the --font-* tokens in globals.css if you rename variables).
const sans = Archivo({ subsets: ['latin'], variable: '--f-sans', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--f-serif', display: 'swap' });
export const metadata: Metadata = {
  metadataBase: new URL(site.url), title: { default: `ARIES® | ${site.tagline}`, template: '%s | ARIES®' }, description: site.description,
  openGraph: { title: 'ARIES® | Independent Creative & Digital Studio', description: site.description, siteName: 'ARIES®', type: 'website' },
  twitter: { card: 'summary_large_image' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${sans.variable} ${serif.variable}`}><body>
    <a className="skip" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></body></html>);
}
