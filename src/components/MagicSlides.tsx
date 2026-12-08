'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';

export function MagicSlides() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = projects.length;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, total]);

  const current = projects[index];
  const prevSlide = () => setIndex((prev) => (prev - 1 + total) % total);
  const nextSlide = () => setIndex((prev) => (prev + 1) % total);

  return (
    <div
      className="magic-slides"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured Project Spotlight"
    >
      <div className="slide-grid">
        <div className="slide-media">
          <Image
            key={current.slug}
            src={current.visual.image}
            alt={current.visual.alt}
            width={1600}
            height={1050}
            priority
          />
        </div>

        <div className="slide-body">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <span className="pill">{current.status === 'live' ? `Live · ${current.year}` : 'In Production · 2026'}</span>
              <span className="mono muted">
                0{index + 1} / 0{total}
              </span>
            </div>

            <h3 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.15rem)', marginBottom: '0.5rem' }}>
              {current.title}
            </h3>
            <p className="tag" style={{ marginBottom: '1rem' }}>
              {current.subtitle}
            </p>
            <p className="muted small">{current.summary}</p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
            <Link href={`/work/${current.slug}`} className="btn dark-btn">
              Read Case Study
            </Link>
            {current.liveUrl && (
              <a
                href={current.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link small"
                style={{ alignSelf: 'center', marginLeft: '0.5rem' }}
              >
                Live Preview ↗
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="slide-controls">
        <div className="slide-dots" role="tablist" aria-label="Choose slide">
          {projects.map((proj, idx) => (
            <button
              key={proj.slug}
              type="button"
              role="tab"
              aria-selected={idx === index}
              aria-label={`Slide ${idx + 1}: ${proj.title}`}
              className={`slide-dot${idx === index ? ' active' : ''}`}
              onClick={() => setIndex(idx)}
            />
          ))}
        </div>

        <div className="slide-arrows">
          <button type="button" className="arrow-btn" onClick={prevSlide} aria-label="Previous project">
            ←
          </button>
          <button type="button" className="arrow-btn" onClick={nextSlide} aria-label="Next project">
            →
          </button>
        </div>
      </div>
    </div>
  );
}
