export type Service = { slug: string; title: string; summary: string; value: string; deliverables: string[] };
export const services: Service[] = [
  { slug: 'web', title: 'Web Design & Development', summary: 'Websites designed and built as one piece of work.',
    value: 'A site is often the first impression and the last check before someone gets in touch. I design the experience and build it in code, so what you approve is what ships: fast, responsive and easy to maintain.',
    deliverables: ['Website design', 'Responsive website development', 'Business and portfolio websites', 'Landing pages', 'UI/UX design'] },
  { slug: 'brand', title: 'Brand Identity & Graphic Design', summary: 'Identities that look the same everywhere they appear.',
    value: 'Consistent visual communication makes a business recognisable and easier to trust. You receive a system, not just a logo, so every new piece of material has rules to follow.',
    deliverables: ['Logo design', 'Visual identity systems', 'Brand collateral', 'Marketing graphics', 'Social media design'] },
  { slug: 'creative', title: 'Digital Creative', summary: 'Visuals and direction for launches, campaigns and decks.',
    value: 'When an idea needs to be understood quickly, the visual treatment does the work. I shape the concept and produce the assets that carry it.',
    deliverables: ['Digital campaign visuals', 'Creative direction', 'Presentation design', 'Digital content design'] },
  { slug: 'ai', title: 'AI & Workflow Solutions', summary: 'Practical automation for repetitive work.',
    value: 'Some tasks are better handled by a well-built workflow. I map what you do repeatedly, then build tools that save time, keeping a person in the loop where judgement matters.',
    deliverables: ['AI-assisted workflows', 'Workflow automation', 'Digital productivity systems', 'Custom AI workflow solutions'] },
];
