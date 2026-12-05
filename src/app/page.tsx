import Link from 'next/link';
import { site } from '@/data/site';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { Button } from '@/components/Button';
import { HeroStage } from '@/components/HeroStage';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/Reveal';
export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  return (<>
    <section className="hero"><div className="wrap">
      <p className="wordmark" aria-label="ARIES">ARIES<sup style={{ fontSize: '.18em', verticalAlign: 'top' }}>®</sup></p>
      <div className="hero-grid"><div>
        <h1>{site.hero.headline[0]}<br /><span className="serif">{site.hero.headline[1]}</span></h1>
        <p className="muted measure" style={{ margin: '1.5rem 0 2rem' }}>{site.hero.text}</p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}><Button href={site.hero.primary.href} solid>{site.hero.primary.label}</Button><Button href={site.hero.secondary.href}>{site.hero.secondary.label}</Button></div>
      </div><HeroStage /></div></div></section>
    <section className="section wrap" aria-labelledby="work-h"><h2 id="work-h" style={{ marginBottom: 'var(--space-4)' }}>Selected work</h2>
      <div className="projects">{featured.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      <p style={{ marginTop: 'var(--space-4)' }}><Link className="link" href="/work">All projects</Link></p></section>
    <section className="section wrap rule" aria-labelledby="svc-h"><h2 id="svc-h">What I do</h2>
      <div style={{ marginTop: 'var(--space-4)' }}>{services.map((s) => (<Reveal key={s.slug} className="svc"><h3>{s.title}</h3><p className="muted">{s.summary}</p><p className="small">{s.deliverables.slice(0, 3).join(', ')}</p></Reveal>))}</div>
      <p><Link className="link" href="/services">Full services</Link></p></section>
    <section className="section wrap rule grid2"><h2>The person behind ARIES</h2><div><p className="measure">{site.about.preview}</p><p style={{ marginTop: '1.5rem' }}><Link className="link" href="/about">About ARIES</Link></p></div></section>
    <section className="section wrap rule"><h2 style={{ maxWidth: '14ch' }}>{site.closing.headline}</h2><p className="muted measure" style={{ margin: '1.5rem 0 2rem' }}>{site.closing.text}</p><Button href="/contact" solid>Start a project</Button></section>
  </>);
}
