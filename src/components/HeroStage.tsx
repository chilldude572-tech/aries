'use client';
import { projects } from '@/data/projects';
import { ProjectVisual } from './ProjectVisual';
// Three layered previews (web, brand, interface) that drift slightly with the pointer.
export function HeroStage() {
  const [web, brand, ui] = [projects.find((p) => p.category === 'web'), projects.find((p) => p.category === 'brand'), projects.find((p) => p.category === 'ux')];
  return (<div className="stage" aria-hidden="true" onPointerMove={(e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--px', String((e.clientX - r.left) / r.width - 0.5));
    e.currentTarget.style.setProperty('--py', String((e.clientY - r.top) / r.height - 0.5));
  }}>
    {web && <div className="card a"><ProjectVisual visual={web.visual} /></div>}
    {brand && <div className="card b"><ProjectVisual visual={brand.visual} /></div>}
    {ui && <div className="card c"><ProjectVisual visual={ui.visual} /></div>}
  </div>);
}
