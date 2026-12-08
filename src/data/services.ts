export type Service = {
  slug: string;
  title: string;
  summary: string;
  value: string;
  timeline: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: 'web',
    title: 'Web Design & Full-Stack Engineering',
    summary: 'Flagship websites engineered for speed, clarity, and conversion.',
    timeline: '2 – 4 Weeks',
    value:
      'Your website is your highest-leverage digital asset. I design the interface and engineer the production code in one seamless workflow—ensuring crisp responsiveness, sub-second load times, and an unmistakable visual signature.',
    deliverables: [
      'Custom Next.js / React or Modern Web Architecture',
      'Bespoke Landing Pages & Personal Brand Flagships',
      'Hospitality, Creative & Studio Portfolios',
      'Technical SEO, Core Web Vitals & Edge Deployment',
    ],
  },
  {
    slug: 'ux',
    title: 'UI/UX Design & Digital Product Systems',
    summary: 'Editorial interfaces and scalable component libraries.',
    timeline: '1 – 3 Weeks',
    value:
      'Great interfaces feel effortless because every spacing token, typographic scale, and user flow was deliberately solved beforehand. I craft high-contrast design systems that elevate user trust from the first scroll.',
    deliverables: [
      'Interactive Figma Prototypes & Wireframes',
      'Typography, Color & Component Design Systems',
      'Mobile-First UX Audits & Redesigns',
      'Micro-Interaction & Motion Choreography',
    ],
  },
  {
    slug: 'creator',
    title: 'Creator Direction & Brand Partnerships (@badlikearies)',
    summary: 'Cultural storytelling, visual campaigns, and audience reach.',
    timeline: 'Campaign-Based',
    value:
      'Leveraging my personal platform @badlikearies, I partner with forward-thinking tech products, lifestyle labels, and creative brands to craft authentic stories that resonate with digitally savvy audiences.',
    deliverables: [
      'Sponsored Product Launches & Tech Reviews',
      'Creative & Visual Direction for Digital Campaigns',
      'Short-Form Video Storytelling (IG / TikTok / X)',
      'Brand Ambassadorships & Community Activation',
    ],
  },
];
