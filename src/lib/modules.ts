/** Registry of the six top-level modules shown on the dashboard. */

export interface ModuleDef {
  slug: string;
  title: string;
  description: string;
  href: string;
  /** Whether this module has shippable screens yet. */
  available: boolean;
}

export const MODULES: ModuleDef[] = [
  {
    slug: 'calculators',
    title: 'Engineering Calculators',
    description:
      'Standards-referenced, export-ready calculations for short-circuit, voltage drop, load analysis, and more.',
    href: '/calculators',
    available: true,
  },
  {
    slug: 'ai-advisor',
    title: 'AI Engineering Advisor',
    description:
      'Engineer-to-engineer guidance that interprets your calculations and answers standards questions with clause references.',
    href: '/ai-advisor',
    available: false,
  },
  {
    slug: 'commissioning',
    title: 'Commissioning Workspace',
    description:
      'Interactive checklists, Megger/IR test records, and FAT/SAT defect tracking — formatted for class submission.',
    href: '/commissioning',
    available: false,
  },
  {
    slug: 'reference',
    title: 'Reference Library',
    description:
      'Searchable ANSI/IEEE device numbers, cable ratings, Ex marking decoder, and class-society comparisons.',
    href: '/reference',
    available: false,
  },
  {
    slug: 'projects',
    title: 'Projects',
    description:
      'Attach calculations, checklists, test records, and chat history to a vessel or platform, with a class-ready register.',
    href: '/projects',
    available: false,
  },
  {
    slug: 'settings',
    title: 'Settings',
    description:
      'Manage your account, subscription tier, team seats, and default standards mode (IEC 60092 vs. ABYC).',
    href: '/settings',
    available: false,
  },
];
