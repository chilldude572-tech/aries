// All global copy lives here. Edit text, nav, contact details and socials in this file.
export const site = {
  name: 'ARIES®', tagline: 'Ideas into impact.', url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  description: 'ARIES is an independent creative and digital studio: web design and development, brand identity, digital creative and AI workflow solutions.',
  email: 'hello@yourdomain.com', // TODO: replace with your real address
  socials: [ // Entries with an empty url are hidden automatically.
    { label: 'Instagram', url: '' }, { label: 'LinkedIn', url: '' }, { label: 'Behance', url: '' }, { label: 'GitHub', url: '' },
  ],
  nav: [ { label: 'Work', href: '/work' }, { label: 'Services', href: '/services' }, { label: 'About', href: '/about' } ],
  cta: { label: 'Start a project', href: '/contact' },
  hero: { headline: ['Digital experiences.', 'Thoughtfully designed.'],
    text: 'ARIES is an independent creative and digital studio combining design, technology and creative thinking to build distinctive digital experiences and visual identities.',
    primary: { label: 'Explore selected work', href: '/work' }, secondary: { label: 'Start a project', href: '/contact' } },
  categories: { web: 'Website Design & Development', brand: 'Brand Identity & Graphic Design', ux: 'UI/UX & Digital Experiences' },
  about: { preview: 'ARIES is one person: a designer and developer who works directly with every client. Design, code and problem-solving happen in the same head, so decisions stay coherent from first sketch to launch.',
    philosophy: ['Design and technology are one discipline here. A layout is only finished when it works on a real phone, loads quickly and can be maintained.', 'Detail is where quality shows. Spacing, type, copy and edge cases get the same attention as the big idea.', 'You work with the person doing the work. No account managers, no hand-offs.'],
    capabilities: ['Next.js, React and TypeScript', 'UI/UX design and prototyping', 'Brand identity and typography', 'Workflow automation and AI-assisted tooling'],
    portrait: '' }, // e.g. '/images/portrait.jpg'. Leave empty to show the placeholder.
  closing: { headline: 'Have something worth building?', text: 'Tell me what you are working on. I reply personally, usually with questions before answers.' },
  contact: { headline: "Let's create something meaningful.", text: 'Share a few details about your project and I will get back to you with next steps.',
    projectTypes: ['Website design & development', 'Brand identity', 'UI/UX design', 'Digital creative', 'AI & workflow solutions', 'Something else'],
    budgets: ['Under $2,000', '$2,000 – $5,000', '$5,000 – $10,000', '$10,000+', 'Not sure yet'] },
  conceptNote: 'Self-initiated concept project. Fictional brief, no client, no commercial results.',
};
