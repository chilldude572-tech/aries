import Link from 'next/link';
import { site } from '@/data/site';
import type { Project } from '@/data/projects';
import { ProjectVisual } from './ProjectVisual';
import { Reveal } from './Reveal';

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Reveal className="pcard">
      <Link href={`/work/${p.slug}`} aria-label={`${p.title}: view project details`}>
        <div className="frame">
          <ProjectVisual visual={p.visual} />
        </div>
        <div className="pcard-top">
          <h3>{p.title}</h3>
          <span className={`pill${p.status === 'in-progress' ? ' wip' : ''}`}>
            {p.status === 'live' ? `Live · ${p.year}` : 'In Production · 2026'}
          </span>
        </div>
        <p className="tag" style={{ marginTop: '0.35rem' }}>
          {site.categories[p.category]}
        </p>
        <p className="muted measure">{p.summary}</p>
      </Link>
    </Reveal>
  );
}
