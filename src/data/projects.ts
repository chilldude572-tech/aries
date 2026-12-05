// Add, remove or reorder projects by editing this array. Order here = order on the site.
export type Project = {
  slug: string; title: string; category: 'web' | 'brand' | 'ux'; concept: boolean; featured: boolean;
  summary: string; role: string[]; tools: string[];
  visual: { variant: 'arch' | 'brand' | 'ui'; image?: string; alt: string }; // image e.g. '/projects/<slug>/cover.jpg' replaces the built-in artwork
  sections: { title: string; body: string }[];
  outcomes?: string; // add only when real, verifiable results exist
};
export const projects: Project[] = [
  { slug: 'meridian-architects', title: 'Meridian Architects', category: 'web', concept: true, featured: true,
    summary: 'A website for a fictional architecture studio, built around restraint and large-format imagery.',
    role: ['Art direction', 'UI design', 'Front-end development'], tools: ['Figma', 'Next.js', 'TypeScript'],
    visual: { variant: 'arch', alt: 'Abstract architectural composition of stacked dark panels' },
    sections: [
      { title: 'Overview', body: 'Meridian is an invented studio designing private houses and small residential buildings. The brief: a site that sells the work without competing with it.' },
      { title: 'The challenge', body: 'Architecture sites tend to be image-heavy and slow, with navigation that hides the projects. The goal was large images, light pages and a short path to an enquiry.' },
      { title: 'Research and thinking', body: 'Reviewing how established practices structure project pages, I noticed most bury the brief and materials below the fold. Someone choosing an architect wants context, not just pictures.' },
      { title: 'Design direction', body: 'A quiet system: one typeface, a narrow palette and a strict column grid. Space does the work decoration usually does.' },
      { title: 'Visual development', body: 'Early layouts used full-bleed images everywhere and flattened the hierarchy. Alternating full-width images with narrower, text-led frames created rhythm.' },
      { title: 'Final execution', body: 'Responsive layouts are re-composed for mobile rather than scaled down, with images cropped to the subject instead of the frame.' },
      { title: 'Design details', body: 'Project metadata sits in a side column on desktop and collapses to one line on mobile. Captions state material and location.' } ] },
  { slug: 'lumen-skin', title: 'Lumen Skin', category: 'brand', concept: true, featured: true,
    summary: 'An identity system for a fictional skincare brand: mark, type, colour, packaging and campaign graphics.',
    role: ['Brand strategy', 'Identity design', 'Packaging', 'Art direction'], tools: ['Illustrator', 'Photoshop', 'Figma'],
    visual: { variant: 'brand', alt: 'Abstract skincare bottle forms on a warm ground' },
    sections: [
      { title: 'Overview', body: 'Lumen Skin is an invented skincare label for people who want fewer, better products. The work covers the identity and its applications.' },
      { title: 'The challenge', body: 'The category is crowded with soft pastels and botanical clichés. The identity had to feel clinical enough to trust and warm enough to use daily.' },
      { title: 'Research and thinking', body: 'I audited shelf language across the category: colour, bottle shape, label hierarchy. The gap was confident minimalism with a human touch.' },
      { title: 'Design direction', body: 'A geometric mark derived from a light source, paired with a high-contrast serif and a neutral sans for ingredients and instructions.' },
      { title: 'Visual development', body: 'Marks were explored on a grid, then tested at 16px and embossed on a bottle shoulder to check they held at both extremes.' },
      { title: 'Final execution', body: 'Primary and secondary logos, colour and type systems, packaging for three products, social templates and a campaign layout.' },
      { title: 'Design details', body: 'A colour code on each package identifies the product line without relying on icons.' } ] },
  { slug: 'orbit-console', title: 'Orbit Console', category: 'ux', concept: true, featured: true,
    summary: 'A responsive dashboard concept for a fictional analytics product, with a documented interface system.',
    role: ['Product thinking', 'UI/UX design', 'Interface system'], tools: ['Figma', 'React', 'TypeScript'],
    visual: { variant: 'ui', alt: 'Abstract dashboard layout with chart blocks' },
    sections: [
      { title: 'Overview', body: 'Orbit is an invented tool for small teams to monitor product usage. The concept explores how dense data can stay readable on desktop and phone.' },
      { title: 'The challenge', body: 'Dashboards often show everything at once. The challenge was deciding what each screen size should lead with.' },
      { title: 'Research and thinking', body: 'I wrote three scenarios (morning check, incident, weekly review) and mapped which metrics each needs first.' },
      { title: 'Design direction', body: 'Dark interface, one data colour, strong type scale. Hierarchy comes from size and spacing rather than colour coding.' },
      { title: 'Visual development', body: 'Components were built as a small system (cards, tables, filters, charts) so new screens reuse the same rules.' },
      { title: 'Final execution', body: 'A desktop overview, a detail view and a mobile layout that prioritises alerts and one chart at a time.' },
      { title: 'Design details', body: 'Empty, loading and error states are designed for every component.' } ] },
];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
