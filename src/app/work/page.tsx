import type { Metadata } from 'next';
import { site } from '@/data/site';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/ProjectCard';
export const metadata: Metadata = { title: 'Work', description: 'Selected web, brand and interface projects by ARIES. All current projects are self-initiated concepts.' };
export default function Work() {
  return (<div className="wrap section" style={{ paddingTop: 'var(--space-4)' }}>
    <h1 className="display">Work</h1><p className="muted measure" style={{ marginTop: '1.5rem' }}>{site.conceptNote} Replace these with client work as it becomes available.</p>
    <div style={{ marginTop: 'var(--space-4)' }}>{(Object.keys(site.categories) as (keyof typeof site.categories)[]).map((c) => {
      const list = projects.filter((p) => p.category === c);
      return (<section key={c} className="cat" aria-labelledby={`c-${c}`}><h2 id={`c-${c}`} style={{ fontSize: 'var(--fs-h3)' }}>{site.categories[c]}</h2>
        {list.length ? <div className="projects" style={{ gridTemplateColumns: '1fr' }}>{list.map((p) => <ProjectCard key={p.slug} p={p} />)}</div> : <p className="muted">No projects in this category yet.</p>}</section>);
    })}</div></div>);
}
