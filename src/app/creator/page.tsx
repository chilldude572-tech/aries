import type { Metadata } from 'next';
import { site } from '@/data/site';
import { Button } from '@/components/Button';

export const metadata: Metadata = {
  title: 'Creator & Media (@badlikearies)',
  description:
    'Digital influence, content pillars, audience demographics, and brand collaboration opportunities with Aries (@badlikearies).',
};

export default function CreatorPage() {
  const c = site.creator;
  return (
    <div className="wrap section" style={{ paddingTop: 'var(--space-4)' }}>
      <p className="eyebrow">
        <span className="dot" />
        {c.eyebrow}
      </p>
      <h1 className="display" style={{ maxWidth: '15ch' }}>
        {c.headline}
      </h1>
      <p className="muted measure" style={{ marginTop: '1.5rem' }}>
        {c.intro}
      </p>

      <div className="metrics" style={{ marginTop: 'var(--space-4)' }}>
        {c.stats.map((s) => (
          <div key={s.label}>
            <p className="metric-val" style={{ color: 'var(--amber)' }}>
              {s.metric}
            </p>
            <p className="metric-lbl">{s.label}</p>
          </div>
        ))}
      </div>

      <section style={{ marginTop: 'var(--space-5)' }}>
        <p className="eyebrow">Content Verticals</p>
        <h2 style={{ marginBottom: '2rem' }}>What I create</h2>
        <div className="bento">
          {c.pillars.map((p, idx) => (
            <div key={p.title} className="card-box">
              <span className="mono" style={{ color: 'var(--amber)' }}>
                0{idx + 1}
              </span>
              <div>
                <h3 style={{ marginBottom: '0.75rem' }}>{p.title}</h3>
                <p className="muted small">{p.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section rule" style={{ marginTop: 'var(--space-5)' }}>
        <div className="grid2">
          <div>
            <p className="eyebrow">Partnerships</p>
            <h2>Work with @badlikearies</h2>
          </div>
          <div>
            <p className="muted measure">
              Available for product launches, tech & lifestyle ambassadorships, UI/UX creative direction, and sponsored social storytelling. Reach out directly for current rate cards and campaign availability.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <Button href="/contact?type=Creator+%2F+Influencer+Brand+Partnership+(%40badlikearies)" solid>
                Book a campaign
              </Button>
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn">
                WhatsApp: {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
