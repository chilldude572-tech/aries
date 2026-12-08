import type { Metadata } from 'next';
import Image from 'next/image';
import { site } from '@/data/site';
import { Button } from '@/components/Button';

export const metadata: Metadata = {
  title: 'About Aries (@badlikearies)',
  description: 'Web developer, designer, and creator educated at Ho Technical University, Volta Region, Ghana.',
};

export default function About() {
  const a = site.about;
  return (
    <div className="wrap section" style={{ paddingTop: 'var(--space-4)' }}>
      <p className="eyebrow">
        <span className="dot" />
        About · {site.handle}
      </p>
      <h1 className="display" style={{ maxWidth: '14ch' }}>
        {a.headline}
      </h1>

      <div className="grid2" style={{ marginTop: 'var(--space-4)' }}>
        <div>
          <div className="portrait-wrap">
            <Image
              src={a.portrait}
              alt="Aries (@badlikearies) — Web Developer & Digital Creator"
              width={800}
              height={900}
              priority
            />
          </div>
          <div className="card-box" style={{ marginTop: '1.5rem' }}>
            <p className="mono" style={{ color: 'var(--amber)' }}>
              Education & Background
            </p>
            <h3>{site.education.institution}</h3>
            <p className="small muted">{site.education.location}</p>
            <p className="small">{site.education.note}</p>
          </div>
        </div>

        <div>
          <p style={{ fontSize: '1.25rem', lineHeight: 1.55 }} className="measure">
            {a.preview}
          </p>
          {a.philosophy.map((t) => (
            <p key={t} className="muted measure" style={{ marginTop: '1.25rem' }}>
              {t}
            </p>
          ))}

          <h2 style={{ fontSize: 'var(--fs-h3)', margin: '3rem 0 1rem' }}>Core Stack & Capabilities</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {a.capabilities.map((c) => (
              <li
                key={c}
                className="rule"
                style={{ padding: '0.75rem 0', display: 'flex', justifyContent: 'space-between' }}
              >
                <span>{c}</span>
                <span style={{ color: 'var(--amber)' }}>✦</span>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Button href="/contact" solid>
              Start a project
            </Button>
            <Button href="/work">Inspect live sites</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
