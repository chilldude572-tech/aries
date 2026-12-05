import Image from 'next/image';
import type { Project } from '@/data/projects';
// Renders the project's image if one is set in data/projects.ts, otherwise built-in abstract artwork.
export function ProjectVisual({ visual, priority = false }: { visual: Project['visual']; priority?: boolean }) {
  if (visual.image) return <Image className="vis" src={visual.image} alt={visual.alt} width={1600} height={1100} priority={priority} sizes="(min-width:64rem) 60vw, 100vw" />;
  const svg = {
    arch: (<><rect className="f-c" width="400" height="300" /><rect className="f-i" x="60" y="40" width="90" height="220" /><rect className="f-s" x="150" y="110" width="120" height="150" opacity=".6" /><rect className="f-o" x="270" y="70" width="70" height="190" /><path className="s-i" d="M40 260H360M150 110V40" strokeWidth="1" /></>),
    brand: (<><rect className="f-i" width="400" height="300" /><rect className="f-o" x="95" y="70" width="70" height="170" rx="10" /><rect className="f-o" x="115" y="45" width="30" height="30" /><circle className="f-c" cx="260" cy="170" r="70" /><circle className="f-i" cx="260" cy="170" r="22" /><rect className="f-s" x="95" y="250" width="250" height="2" /></>),
    ui: (<><rect className="f-o" width="400" height="300" /><rect className="f-c" x="0" y="0" width="70" height="300" /><rect className="f-c" x="90" y="20" width="290" height="70" /><g className="f-i">{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={95 + i * 40} y={250 - [60, 90, 70, 120, 100, 150, 130][i]} width="24" height={[60, 90, 70, 120, 100, 150, 130][i]} />)}</g><rect className="f-s" x="105" y="40" width="80" height="8" /></>),
  }[visual.variant];
  return <div className="vis" role="img" aria-label={visual.alt}><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{svg}</svg></div>;
}
