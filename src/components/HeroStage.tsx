'use client';
import { projects } from '@/data/projects';
import { ProjectVisual } from './ProjectVisual';

export function HeroStage() {
  const [ember, lena, photo] = [
    projects.find((p) => p.slug === 'ember-and-oak'),
    projects.find((p) => p.slug === 'lena-okoro'),
    projects.find((p) => p.slug === 'lumiere-visuals-photography'),
  ];

  return (
    <div
      className="stage"
      aria-hidden="true"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--px', String((e.clientX - r.left) / r.width - 0.5));
        e.currentTarget.style.setProperty('--py', String((e.clientY - r.top) / r.height - 0.5));
      }}
    >
      {ember && (
        <div className="card a">
          <ProjectVisual visual={ember.visual} />
        </div>
      )}
      {lena && (
        <div className="card b">
          <ProjectVisual visual={lena.visual} />
        </div>
      )}
      {photo && (
        <div className="card c">
          <ProjectVisual visual={photo.visual} />
        </div>
      )}
    </div>
  );
}
