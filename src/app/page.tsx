import Link from 'next/link';
import { site } from '@/data/site';
import { services } from '@/data/services';
import { Button } from '@/components/Button';
import { HeroStage } from '@/components/HeroStage';
import { MagicSlides } from '@/components/MagicSlides';
import { Reveal } from '@/components/Reveal';

const marqueeItems = [
  { tag: 'WEB ENGINEERING', text: 'Next.js · React · TypeScript' },
  { tag: 'CREATOR & INFLUENCE', text: '@badlikearies · 45K+ Reach' },
  { tag: 'LIVE DEPLOYMENT', text: 'Ember & Oak · Lena Okoro' },
  { tag: 'UI/UX DIRECTION', text: 'Editorial Systems & Motion' },
  { tag: 'EDUCATION', text: 'Ho Technical University · Volta Region, Ghana' },
];

export default function Home() {
  return (
    <>
      {/* 1. HERO (Deep Obsidian-Forest + Emerald Glow) */}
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
              <p className="muted measure" style={{ margin: '1.5rem 0 2rem' }}>
                {site.hero.text}
              </p>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Button href={site.hero.primary.href} solid>
                  {site.hero.primary.label}
                </Button>
                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  WhatsApp Direct ↗
                </a>
              </div>
            </div>
            <HeroStage />
          </div>
        </div>
      </section>

      {/* 2. KINETIC MAGIC MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item">
              <b>✦ {item.tag}:</b> {item.text}
            </span>
          ))}
        </div>
      </div>

      {/* 3. WARM ALABASTER CONTRAST BAND: MAGIC SLIDES SHOWCASE + METRICS (Breaks up dark surfaces!) */}
      <section className="section band-light" aria-labelledby="work-h">
        <div className="wrap">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '2.5rem',
            }}
          >
            <div>
              <p className="eyebrow">01 / Selected Builds</p>
              <h2 id="work-h">
                Featured <span className="serif">work & live launches.</span>
              </h2>
            </div>
            <Link className="link" href="/work">
              Explore full project index →
            </Link>
          </div>

          <MagicSlides />

          <div className="metrics" style={{ marginTop: '3.5rem', borderTop: '1px solid rgba(10, 23, 18, 0.12)' }}>
            {site.metrics.map((m) => (
              <div key={m.label}>
                <p className="metric-val">{m.value}</p>
                <p className="metric-lbl">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CAPABILITIES (Clean, concise 3-row architectural list) */}
      <section className="section wrap" aria-labelledby="svc-h">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p className="eyebrow">02 / Capabilities</p>
            <h2 id="svc-h">What I build</h2>
          </div>
          <Link className="link" href="/services">
            View services & timelines →
          </Link>
        </div>

        <div style={{ marginTop: 'var(--space-3)' }}>
          {services.map((s) => (
            <Reveal key={s.slug} className="svc">
              <h3>{s.title}</h3>
              <p className="muted">{s.summary}</p>
              <p className="small" style={{ color: 'var(--emerald-bright)' }}>
                {s.deliverables.slice(0, 2).join(' · ')}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. DUAL IDENTITY TEASER -> INTERIOR PAGES */}
      <section className="section wrap rule grid2">
        <div>
          <p className="eyebrow">03 / Behind ARIES®</p>
          <h2>
            Developer & <span className="serif">cultural creator.</span>
          </h2>
        </div>
        <div>
          <p className="measure">{site.about.preview}</p>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '1.75rem' }}>
            <Link className="link" href="/about">
              Story & Ho Technical University →
            </Link>
            <Link className="link" href="/creator">
              @badlikearies Media Kit →
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CLOSING CTA */}
      <section className="section wrap rule">
        <p className="eyebrow">04 / Start a Conversation</p>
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
