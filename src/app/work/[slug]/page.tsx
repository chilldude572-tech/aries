import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/data/site';
import { projects, getProject } from '@/data/projects';
import { ProjectVisual } from '@/components/ProjectVisual';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: `${p.title} | ARIES®`, description: p.summary },
  };
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="wrap section" style={{ paddingTop: 'var(--space-4)' }}>
      <p className="small">
        <Link className="link" href="/work">
          ← Back to all work
        </Link>
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', margin: '1.25rem 0' }}>
        <div>
          <p className="eyebrow">{p.subtitle}</p>
          <h1 className="display">{p.title}</h1>
        </div>
        {p.liveUrl ? (
          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn solid">
            Visit Live Website ↗
          </a>
        ) : (
          <span className="pill wip">In Production · Launching Soon</span>
        )}
      </div>

      <p className="muted measure">{p.summary}</p>

      <div className="meta">
        <div>
          <p className="mono muted">Discipline</p>
          <p style={{ marginTop: '0.35rem' }}>{site.categories[p.category]}</p>
        </div>
        <div>
          <p className="mono muted">Role</p>
          <p style={{ marginTop: '0.35rem' }}>{p.role.join(', ')}</p>
        </div>
        <div>
          <p className="mono muted">Stack & Tools</p>
          <p style={{ marginTop: '0.35rem' }}>{p.tools.join(', ')}</p>
        </div>
        <div>
          <p className="mono muted">Year</p>
          <p style={{ marginTop: '0.35rem' }}>{p.year}</p>
        </div>
      </div>

      <div style={{ aspectRatio: '16/9', border: '1px solid var(--line-strong)', overflow: 'hidden' }}>
        <ProjectVisual visual={p.visual} priority />
      </div>

      <div style={{ marginTop: 'var(--space-4)' }}>
        <div className="cs">
          <h2>Key Highlights</h2>
          <ul style={{ paddingLeft: '1.2rem', display: 'grid', gap: '0.6rem' }}>
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        {p.sections.map((s) => (
          <Reveal key={s.title} className="cs">
            <h2>{s.title}</h2>
            <p className="measure">{s.body}</p>
          </Reveal>
        ))}

        <div className="cs">
          <h2>Status & Outcomes</h2>
          <p className="measure" style={{ color: 'var(--amber)' }}>
            {p.outcomes}
          </p>
        </div>
      </div>

      <div style={{ marginTop: 'var(--space-4)', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Button href={`/work/${next.slug}`}>Next: {next.title}</Button>
        <Button href="/contact" solid>
          Start a similar project
        </Button>
      </div>
    </article>
  );
}
