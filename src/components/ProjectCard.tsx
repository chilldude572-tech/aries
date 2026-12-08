import Link from 'next/link';
import { site } from '@/data/site';
import type { Project } from '@/data/projects';
import { ProjectVisual } from './ProjectVisual';
import { Reveal } from './Reveal';
export function ProjectCard({ p }: { p: Project }) {
  return (<Reveal className="pcard"><Link href={`/work/${p.slug}`} aria-label={`${p.title}: view case study`}>
    <div className="frame"><ProjectVisual visual={p.visual} /></div>
    <h3>{p.title}</h3><p className="tag">{site.categories[p.category]}{p.concept ? ' (concept project)' : ''}</p>
    <p className="muted measure">{p.summary}</p></Link></Reveal>);
}
