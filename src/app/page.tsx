import Link from 'next/link';
import { site } from '@/data/site';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { Button } from '@/components/Button';
import { HeroStage } from '@/components/HeroStage';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/Reveal';

export default function Home() {
  const featured = projects.slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">
                <span className="dot" aria-hidden="true" />
                {site.hero.eyebrow}
              </p>
              <h1>
                {site.hero.headline[0]}
                <br />
                <span className="serif">{site.hero.headline[1]}</span>
              </h1>
              <p className="muted measure" style={{ margin: '1.5rem 0 2.25rem' }}>
                {site.hero.text}
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Button href={site.hero.primary.href} solid>
                  {site.hero.primary.label}
                </Button>
                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn amber"
                >
                  WhatsApp Direct
                </a>
              </div>
            </div>
            <HeroStage />
          </div>
        </div>
      </section>

      <section className="wrap" aria-label="Key Highlights">
        <div className="metrics">
          {site.metrics.map((m) => (
            <div key={m.label}>
              <p className="metric-val">{m.value}</p>
              <p className="metric-lbl">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap" aria-labelledby="work-h">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: 'var(--space-4)' }}>
          <div>
            <p className="eyebrow">01 / Portfolio</p>
            <h2 id="work-h">Selected builds</h2>
          </div>
          <Link className="link" href="/work">
            View all work & case studies →
          </Link>
        </div>
        <div className="projects featured">
          {featured.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <section className="section wrap rule" aria-labelledby="svc-h">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p className="eyebrow">02 / Capabilities</p>
            <h2 id="svc-h">What I build</h2>
          </div>
          <Link className="link" href="/services">
            Explore services & timelines →
          </Link>
        </div>
        <div style={{ marginTop: 'var(--space-3)' }}>
          {services.map((s) => (
            <Reveal key={s.slug} className="svc">
              <h3>{s.title}</h3>
              <p className="muted">{s.summary}</p>
              <p className="small" style={{ color: 'var(--amber)' }}>
                {s.deliverables.slice(0, 2).join(' · ')}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap rule grid2">
        <div>
          <p className="eyebrow">03 / Dual Identity</p>
          <h2>Developer & Creator.</h2>
        </div>
        <div>
          <p className="measure">{site.about.preview}</p>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '1.75rem' }}>
            <Link className="link" href="/about">
              Story & Ho Technical University background →
            </Link>
            <Link className="link" href="/creator">
              @badlikearies Media Kit →
            </Link>
          </div>
        </div>
      </section>

      <section className="section wrap rule">
        <p className="eyebrow">04 / Initiate</p>
        <h2 style={{ maxWidth: '16ch' }}>{site.closing.headline}</h2>
        <p className="muted measure" style={{ margin: '1.25rem 0 2rem' }}>
          {site.closing.text}
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Button href="/contact" solid>
            Start a project
          </Button>
          <a href={`mailto:${site.email}`} className="btn">
            {site.email}
          </a>
        </div>
      </section>
    </>
  );
}
