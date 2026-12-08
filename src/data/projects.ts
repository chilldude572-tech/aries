export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: 'web' | 'editorial' | 'upcoming';
  status: 'live' | 'in-progress';
  liveUrl?: string;
  year: string;
  featured: boolean;
  summary: string;
  role: string[];
  tools: string[];
  visual: { variant: 'ember' | 'lena' | 'photo'; image: string; alt: string };
  highlights: string[];
  sections: { title: string; body: string }[];
  outcomes: string;
};

export const projects: Project[] = [
  {
    slug: 'ember-and-oak',
    title: 'Ember & Oak',
    subtitle: 'Bespoke Hospitality & Culinary Web Experience',
    category: 'web',
    status: 'live',
    liveUrl: 'https://ember-oak-xiqs.netlify.app/',
    year: '2025',
    featured: true,
    summary:
      'A rich, atmospheric digital flagship designed and engineered for Ember & Oak—combining editorial typography, tactile visual storytelling, and frictionless reservation flows.',
    role: ['UI/UX Direction', 'Front-End Engineering', 'Responsive Architecture'],
    tools: ['HTML5 / Modern CSS', 'JavaScript', 'Netlify CI/CD'],
    visual: {
      variant: 'ember',
      image: '/projects/ember-and-oak.jpg',
      alt: 'Ember & Oak hospitality web interface showcase',
    },
    highlights: [
      'Atmospheric palette calibrated for upscale hospitality and culinary storytelling',
      'Fluid mobile-first showcase layout with zero layout shift',
      'Deployed on Netlify edge CDN for sub-second global load times',
    ],
    sections: [
      {
        title: 'Overview',
        body: 'Ember & Oak required a digital presence capable of translating physical warmth, craft, and curated dining aesthetics onto mobile and desktop screens without clutter.',
      },
      {
        title: 'Design & Engineering Approach',
        body: 'I structured the experience around generous negative space, crisp serif/sans pairings, and clear visual hierarchy so visitors move effortlessly from brand story to action.',
      },
      {
        title: 'Execution & Performance',
        body: 'Built with clean semantic markup, responsive grid systems, and optimized asset delivery hosted live at ember-oak-xiqs.netlify.app.',
      },
    ],
    outcomes:
      'Live production site delivering fast load performance across mobile networks and a cohesive, high-trust brand impression.',
  },
  {
    slug: 'lena-okoro',
    title: 'Lena Okoro',
    subtitle: 'Executive Personal Brand & Editorial Portfolio',
    category: 'editorial',
    status: 'live',
    liveUrl: 'https://lena-okoro-ufah.netlify.app/',
    year: '2025',
    featured: true,
    summary:
      'An editorial personal brand platform built for Lena Okoro—crafted to spotlight authority, featured work, and direct client engagement with refined typographic poise.',
    role: ['Brand Web Design', 'UI Engineering', 'Interaction Polish'],
    tools: ['Modern CSS', 'JavaScript', 'Responsive Grid', 'Netlify'],
    visual: {
      variant: 'lena',
      image: '/projects/lena-okoro.jpg',
      alt: 'Lena Okoro executive personal brand web interface',
    },
    highlights: [
      'Editorial asymmetric grid tailored for personal authority and storytelling',
      'Clean section pacing that keeps visitors engaged from hero to contact',
      'Fully responsive typography and touch-friendly mobile navigation',
    ],
    sections: [
      {
        title: 'Overview',
        body: 'Personal brands live or die by clarity and credibility. For Lena Okoro, the objective was an understated yet commanding online home that positions her work at an international standard.',
      },
      {
        title: 'Visual System',
        body: 'By pairing disciplined grid alignment with expressive headlines and restrained accent tones, the interface lets photography and copy carry the narrative.',
      },
      {
        title: 'Live Deployment',
        body: 'Engineered from scratch and deployed at lena-okoro-ufah.netlify.app with cross-browser compatibility and crisp responsive scaling.',
      },
    ],
    outcomes:
      'Live personal brand flagship providing a polished central hub for speaking, collaborations, and client inquiries.',
  },
  {
    slug: 'lumiere-visuals-photography',
    title: 'Studio Lumière (In Production)',
    subtitle: 'Bespoke Visual Portfolio for an Editorial Photographer',
    category: 'upcoming',
    status: 'in-progress',
    year: '2026',
    featured: true,
    summary:
      'Currently in active development: an ultra-minimal, gallery-grade portfolio and print booking platform engineered for a commercial and editorial photographer.',
    role: ['Art Direction', 'Next.js Architecture', 'Gallery UX Engineering'],
    tools: ['Next.js', 'TypeScript', 'CSS Grid', 'Optimized Image Pipeline'],
    visual: {
      variant: 'photo',
      image: '/projects/studio-lumiere.jpg',
      alt: 'Studio Lumière upcoming photographer portfolio interface preview',
    },
    highlights: [
      'Zero-compression lightbox & aspect-ratio-aware masonry galleries',
      'Commission booking flow & private client proofing experience',
      'Launching soon — preview architecture available upon request',
    ],
    sections: [
      {
        title: 'Project Status (Coming Soon)',
        body: 'This project is currently in active build and serves as a live preview placeholder in my portfolio. Final client photography and domain launch are scheduled shortly.',
      },
      {
        title: 'Architectural Vision',
        body: 'Photographers need interfaces that disappear behind their frames. I am engineering an adaptive gallery system with smooth slide transitions, lens/EXIF metadata tags, and instant mobile swiping.',
      },
      {
        title: 'Technical Priorities',
        body: 'Progressive image loading, next-gen AVIF/WebP delivery, and hardware-accelerated layout transitions ensure high-resolution galleries feel instantaneous.',
      },
    ],
    outcomes:
      'Currently in active development. Full case study and live URL will be published immediately upon client launch.',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
