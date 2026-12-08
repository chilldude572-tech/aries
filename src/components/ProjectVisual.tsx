import Image from 'next/image';
import type { Project } from '@/data/projects';

export function ProjectVisual({ visual, priority = false }: { visual: Project['visual']; priority?: boolean }) {
  if (visual.image) {
    return (
      <Image
        className="vis"
        src={visual.image}
        alt={visual.alt}
        width={1600}
        height={1100}
        priority={priority}
        sizes="(min-width:64rem) 60vw, 100vw"
      />
    );
  }

  const svg = {
    ember: (
      <>
        <rect className="f-c" width="400" height="300" />
        <rect className="f-o" x="32" y="28" width="150" height="244" />
        <circle className="f-a" cx="107" cy="110" r="34" />
        <rect className="f-i" x="62" y="168" width="90" height="8" />
        <rect className="f-s" x="74" y="186" width="66" height="4" opacity="0.6" />
        <rect className="f-i" x="206" y="45" width="162" height="100" opacity="0.9" />
        <rect className="f-a" x="206" y="162" width="76" height="95" opacity="0.85" />
        <rect className="f-o" x="294" y="162" width="74" height="95" />
        <path className="s-a" d="M206 28H368" strokeWidth="1.5" />
      </>
    ),
    lena: (
      <>
        <rect className="f-o" width="400" height="300" />
        <rect className="f-c" x="24" y="24" width="352" height="252" />
        <rect className="f-i" x="48" y="54" width="140" height="18" />
        <rect className="f-a" x="48" y="82" width="96" height="10" />
        <rect className="f-s" x="48" y="114" width="130" height="4" opacity="0.5" />
        <rect className="f-s" x="48" y="126" width="110" height="4" opacity="0.5" />
        <rect className="f-i" x="218" y="48" width="132" height="175" />
        <circle className="f-a" cx="284" cy="118" r="28" />
        <path className="f-o" d="M244 205C244 176 324 176 324 205Z" />
        <path className="s-i" d="M48 242H350" strokeWidth="1" opacity="0.3" />
      </>
    ),
    photo: (
      <>
        <rect className="f-c" width="400" height="300" />
        <rect className="f-o" x="30" y="30" width="340" height="240" />
        <circle className="s-a" cx="200" cy="150" r="76" strokeWidth="1.5" />
        <circle className="s-i" cx="200" cy="150" r="52" strokeWidth="1" opacity="0.45" />
        <circle className="f-a" cx="200" cy="150" r="18" />
        <path className="s-a" d="M48 64V48H64M352 64V48H336M48 236V252H64M352 236V252H336" strokeWidth="1.5" />
        <rect className="f-i" x="155" y="244" width="90" height="6" opacity="0.8" />
      </>
    ),
  }[visual.variant];

  return (
    <div className="vis" role="img" aria-label={visual.alt}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {svg}
      </svg>
    </div>
  );
}
