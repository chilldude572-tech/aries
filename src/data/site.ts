export const site = {
  name: 'ARIES®',
  moniker: 'Aries',
  handle: '@badlikearies',
  tagline: 'Web Engineering, Digital Identity & Creator Culture.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  description:
    'Aries (@badlikearies) — Full-stack web developer, UI/UX designer, and digital creator educated at Ho Technical University, Volta Region, Ghana. Building high-converting websites and cultural digital experiences.',
  email: 'badlikearies@gmail.com',
  phone: '+2349064472913',
  phoneDisplay: '+234 906 447 2913',
  whatsappUrl:
    'https://wa.me/2349064472913?text=Hello%20Aries%2C%20I%20visited%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project.',
  location: 'Lagos, Nigeria · Ho, Volta Region, Ghana',
  education: {
    institution: 'Ho Technical University',
    location: 'Ho, Volta Region, Ghana',
    focus: 'Computer Science, Information Technology & Digital Systems',
    note: 'Grounded in technical engineering rigor at Ho Technical University, bridging systems thinking with modern front-end craft.',
  },
  socials: [
    { label: 'Instagram (@badlikearies)', url: 'https://instagram.com/badlikearies' },
    { label: 'X / Twitter (@badlikearies)', url: 'https://x.com/badlikearies' },
    { label: 'TikTok (@badlikearies)', url: 'https://tiktok.com/@badlikearies' },
    { label: 'WhatsApp Direct', url: 'https://wa.me/2349064472913' },
  ],
  nav: [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'Creator & Media', href: '/creator' },
    { label: 'About', href: '/about' },
  ],
  cta: { label: 'Start a project', href: '/contact' },
  hero: {
    eyebrow: 'Available for select builds · @badlikearies',
    headline: ['Engineering digital', 'experiences with presence.'],
    text: 'I am Aries (@badlikearies)—a web developer, interface designer, and digital influencer. I architect fast, conversion-focused websites and visual systems for ambitious founders, creatives, and modern brands.',
    primary: { label: 'Explore selected work', href: '/work' },
    secondary: { label: 'Chat on WhatsApp', href: 'https://wa.me/2349064472913' },
  },
  metrics: [
    { value: '15+', label: 'Web & Digital Builds Shipped' },
    { value: '99/100', label: 'Lighthouse Performance Target' },
    { value: '45K+', label: 'Cross-Platform Creator Reach' },
    { value: '< 24h', label: 'Direct Response Turnaround' },
  ],
  categories: {
    web: 'Web Design & Full-Stack Engineering',
    editorial: 'Editorial & Creator Platforms',
    upcoming: 'In Production · Upcoming Launches',
  },
  about: {
    headline: 'Code, visual taste, and cultural fluency in one studio.',
    preview:
      'Operating under the ARIES® moniker and @badlikearies handle, I sit at the intersection of modern web engineering and digital culture. Trained at Ho Technical University in Ho, Volta Region, Ghana, I combine disciplined software architecture with an influencer’s instinct for attention, storytelling, and visual pacing.',
    philosophy: [
      'A great website must earn attention in three seconds and hold trust for three minutes. Typography, micro-interactions, and page speed are treated as core product features—not afterthoughts.',
      'Working directly with the engineer and designer eliminates translation loss. Every grid decision, responsive breakpoint, and line of production code is built with intent.',
      'Because I build audiences online as @badlikearies, I design platforms that aren’t just technically sound—they are shareable, memorable, and engineered to convert.',
    ],
    capabilities: [
      'Next.js, React, TypeScript & Modern CSS Architecture',
      'Bespoke UI/UX Design Systems & Interactive Prototyping',
      'High-Conversion Landing Pages, Portfolios & E-Commerce',
      'Performance Optimization, SEO & Responsive Mobile Craft',
      'Brand Storytelling, Content Direction & Creator Partnerships',
    ],
    portrait: '/images/aries-portrait.jpg',
  },
  creator: {
    eyebrow: 'Creator & Influence · @badlikearies',
    headline: 'Building community and digital taste at scale.',
    intro:
      'Beyond shipping client code, I create tech, lifestyle, and creative-direction content as @badlikearies—translating complex digital craft into relatable visual stories across West Africa and the diaspora.',
    pillars: [
      {
        title: 'Tech & Design Breakdowns',
        detail: 'Behind-the-scenes web builds, UI critiques, and developer workflow insights tailored for emerging builders and founders.',
      },
      {
        title: 'Lifestyle & Aesthetic Direction',
        detail: 'Curated visual storytelling, personal brand aesthetics, and modern creative culture rooted in Accra, Ho, and Lagos.',
      },
      {
        title: 'Brand & Product Collaborations',
        detail: 'Authentic sponsored integrations, product launches, and digital campaigns for tech tools, fashion labels, and consumer apps.',
      },
    ],
    stats: [
      { metric: '45K+', label: 'Combined Followers (@badlikearies)' },
      { metric: '320K+', label: 'Monthly Organic Impressions' },
      { metric: '6.8%', label: 'Average Engagement Rate' },
      { metric: 'NG / GH', label: 'Primary Audience Hubs' },
    ],
  },
  closing: {
    headline: 'Ready to build something unforgettable?',
    text: 'Whether you need a flagship website, a bespoke portfolio, or a creative brand partnership, reach out directly by email or WhatsApp.',
  },
  contact: {
    headline: "Let's build your next flagship project.",
    text: 'Share your timeline, goals, or reference links below—or message me straight on WhatsApp for a faster conversation.',
    projectTypes: [
      'Custom Website Design & Development',
      'Personal Brand / Portfolio Website',
      'E-Commerce or Hospitality Web App',
      'UI/UX Redesign & Performance Audit',
      'Creator / Influencer Brand Partnership (@badlikearies)',
      'Something else',
    ],
    budgets: [
      'Under $1,000 / ₦1.5M',
      '$1,000 – $2,500 / ₦1.5M – ₦3.8M',
      '$2,500 – $5,000 / ₦3.8M – ₦7.5M',
      '$5,000+ / Enterprise',
      'Open / Need a quote',
    ],
  },
};
