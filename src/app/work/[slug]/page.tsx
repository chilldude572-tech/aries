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
  const p = getProject(params.slug); if (!p) return {};
  return { title: p.title, description: p.summary, openGraph: { title: `${p.title} | ARIES®`, description: p.summary } };
}
export default function CaseStudy({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug); if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === p.slug); const next = projects[(i + 1) % projects.length];
  return (<article className="wrap section" style={{ paddingTop: 'var(--space-4)' }}>
    <p className="small"><Link className="link" href="/work">Work</Link></p>
    <h1 className="display" style={{ margin: '1rem 0' }}>{p.title}</h1>
    <p className="muted measure">{p.summary}</p>
    {p.concept && <p style={{ marginTop: '1.5rem' }}><span className="badge">{site.conceptNote}</span></p>}
    <div className="meta"><div><p className="small muted">Category</p><p>{site.categories[p.category]}</p></div><div><p className="small muted">Role</p><p>{p.role.join(', ')}</p></div><div><p className="small muted">Tools</p><p>{p.tools.join(', ')}</p></div></div>
    <div style={{ aspectRatio: '16/9', border: '1px solid var(--line)', overflow: 'hidden' }}><ProjectVisual visual={p.visual} priority /></div>
    <div style={{ marginTop: 'var(--space-4)' }}>{p.sections.map((s) => <Reveal key={s.title} className="cs"><h2>{s.title}</h2><p className="measure">{s.body}</p></Reveal>)}
      <div className="cs"><h2>Outcomes</h2><p className="measure muted">{p.outcomes ?? 'No outcomes to report. This is a concept project, so no real-world results exist and none are claimed.'}</p></div></div>
    <p className="small muted">Mockups and screenshots: add image files under <code>public/projects/{p.slug}/</code> and reference them in <code>src/data/projects.ts</code>.</p>
    <div style={{ marginTop: 'var(--space-4)', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}><Button href={`/work/${next.slug}`}>Next: {next.title}</Button><Button href="/contact" solid>Start a project</Button></div>
  </article>);
}
