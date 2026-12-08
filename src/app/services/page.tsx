import type { Metadata } from 'next';
import { site } from '@/data/site';
import { services } from '@/data/services';
import { Button } from '@/components/Button';

export const metadata: Metadata = {
  title: 'Services & Process',
  description: 'Web engineering, UI/UX design systems, and @badlikearies creator partnerships.',
};

const processSteps = [
  { step: '01', title: 'Discovery & Architecture', desc: 'Clarifying goals, target audience, sitemap, and technical requirements before writing a single line of code.' },
  { step: '02', title: 'Visual Direction & UI', desc: 'Crafting bespoke typography, color systems, and responsive layouts engineered for high trust and conversion.' },
  { step: '03', title: 'Production Engineering', desc: 'Clean, modular front-end and full-stack development with smooth motion and strict performance budgets.' },
  { step: '04', title: 'QA, Launch & Handover', desc: 'Cross-device testing, SEO metadata, custom domain deployment, and post-launch support.' },
];

export default function Services() {
  return (
    <div className="wrap section" style={{ paddingTop: 'var(--space-4)' }}>
      <p className="eyebrow">
        <span className="dot" />
        Capabilities & Engagement
      </p>
      <h1 className="display">Services</h1>
      <p className="muted measure" style={{ marginTop: '1.25rem' }}>
        End-to-end digital execution—from first architectural wireframe to live production deployment and cultural amplification.
      </p>

      <div style={{ marginTop: 'var(--space-4)' }}>
        {services.map((s) => (
          <section key={s.slug} className="svc" aria-labelledby={`s-${s.slug}`}>
            <div>
              <span className="mono" style={{ color: 'var(--amber)' }}>Typical Timeline: {s.timeline}</span>
              <h2 id={`s-${s.slug}`} style={{ fontSize: 'var(--fs-h3)', marginTop: '0.5rem' }}>
                {s.title}
              </h2>
              <p className="muted" style={{ marginTop: '1rem' }}>
                {s.value}
              </p>
            </div>
            <div>
              <p className="mono muted">Deliverables</p>
              <ul>
                {s.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <Button href={`/contact?type=${encodeURIComponent(s.title)}`} solid>
                Enquire about this
              </Button>
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn">
                Quick WhatsApp Chat
              </a>
            </div>
          </section>
        ))}
      </div>

      <section className="section rule" style={{ marginTop: 'var(--space-4)' }}>
        <p className="eyebrow">How I Work</p>
        <h2 style={{ marginBottom: '2rem' }}>Four-stage execution</h2>
        <div className="bento" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))' }}>
          {processSteps.map((p) => (
            <div key={p.step} className="card-box">
              <span className="mono" style={{ color: 'var(--amber)' }}>Phase {p.step}</span>
              <div>
                <h3 style={{ marginBottom: '0.5rem' }}>{p.title}</h3>
                <p className="muted small">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
