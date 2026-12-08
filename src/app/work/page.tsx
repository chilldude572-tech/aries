import type { Metadata } from 'next';
import { site } from '@/data/site';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Work & Case Studies',
  description: 'Selected live web builds and upcoming digital flagships engineered by Aries (@badlikearies).',
};

export default function Work() {
  return (
    <div className="wrap section" style={{ paddingTop: 'var(--space-4)' }}>
      <p className="eyebrow">
        <span className="dot" />
        Selected Index · 2025–2026
      </p>
      <h1 className="display">Work</h1>
      <p className="muted measure" style={{ marginTop: '1.25rem' }}>
        A curated showcase of live client websites, personal brand flagships, and upcoming builds currently in active development.
      </p>

      <div style={{ marginTop: 'var(--space-4)' }}>
        {(Object.keys(site.categories) as (keyof typeof site.categories)[]).map((c) => {
          const list = projects.filter((p) => p.category === c);
          if (!list.length) return null;
          return (
            <section key={c} className="cat" aria-labelledby={`c-${c}`}>
              <div>
                <h2 id={`c-${c}`} style={{ fontSize: 'var(--fs-h3)' }}>
                  {site.categories[c]}
                </h2>
              </div>
              <div className="projects" style={{ gridTemplateColumns: '1fr' }}>
                {list.map((p) => (
                  <ProjectCard key={p.slug} p={p} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
