import type { Metadata } from 'next';
import { site } from '@/data/site';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a project or creator collaboration with Aries (@badlikearies). Reach out via email, phone, or WhatsApp.',
};

export default function Contact() {
  const socials = site.socials.filter((s) => s.url);
  return (
    <div className="wrap section" style={{ paddingTop: 'var(--space-4)' }}>
      <div className="grid2">
        <div>
          <p className="eyebrow">
            <span className="dot" />
            Direct Contact · {site.handle}
          </p>
          <h1 className="display" style={{ fontSize: 'clamp(2.4rem, 5.5vw, 5rem)' }}>
            {site.contact.headline}
          </h1>
          <p className="muted measure" style={{ margin: '1.5rem 0 2rem' }}>
            {site.contact.text}
          </p>

          <div className="card-box" style={{ marginBottom: '2rem' }}>
            <div>
              <p className="mono muted">Email</p>
              <p style={{ marginTop: '0.25rem' }}>
                <a className="link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            </div>
            <div>
              <p className="mono muted">Phone & WhatsApp</p>
              <p style={{ marginTop: '0.25rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a className="link" href={`tel:${site.phone}`}>
                  {site.phoneDisplay}
                </a>
                <a
                  className="link"
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--amber)' }}
                >
                  Open WhatsApp Chat ↗
                </a>
              </p>
            </div>
            <div>
              <p className="mono muted">Bases</p>
              <p className="small" style={{ marginTop: '0.25rem' }}>
                {site.location}
              </p>
            </div>
          </div>

          {socials.length > 0 && (
            <div className="small" style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
              {socials.map((s) => (
                <a key={s.label} className="link" href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
