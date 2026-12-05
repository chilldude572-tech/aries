// ARIES symbol: two horn-like arcs meeting a single stem. Same path as src/app/icon.svg.
export function Symbol({ size = 28 }: { size?: number }) {
  return (<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27V13M16 13C16 6 7 5 7 10.5S13 17 16 13m0 0c0-7 9-8 9-2.5S19 17 16 13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>);
}
export function Logo() { return (<span className="logo"><Symbol /><span>ARIES<sup style={{ fontSize: '.6em' }}>®</sup></span></span>); }
