import type { Metadata } from 'next';
import Image from 'next/image';
import { site } from '@/data/site';
import { Button } from '@/components/Button';
export const metadata: Metadata = { title: 'About', description: 'ARIES is an independent creative practice combining design, technology and problem-solving.' };
export default function About() {
  const a = site.about;
  return (<div className="wrap section" style={{ paddingTop: 'var(--space-4)' }}>
    <h1 className="display" style={{ maxWidth: '12ch' }}>Design, technology, one person.</h1>
    <div className="grid2" style={{ marginTop: 'var(--space-4)' }}>
      {a.portrait ? <Image src={a.portrait} alt="Portrait of the founder of ARIES" width={800} height={1000} /> : <div className="portrait">Portrait placeholder. Set <code>about.portrait</code> in src/data/site.ts</div>}
      <div><p className="measure">{a.preview}</p>{a.philosophy.map((t) => <p key={t} className="muted measure" style={{ marginTop: '1.25rem' }}>{t}</p>)}
        <h2 style={{ fontSize: 'var(--fs-h3)', margin: '3rem 0 1rem' }}>Capabilities</h2><ul style={{ listStyle: 'none', padding: 0 }}>{a.capabilities.map((c) => <li key={c} className="rule" style={{ padding: '.6rem 0' }}>{c}</li>)}</ul>
        <div style={{ marginTop: '2rem' }}><Button href="/contact" solid>Work with me</Button></div></div></div></div>);
}
