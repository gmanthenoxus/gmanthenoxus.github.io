/*
  Component library registry: the single source of truth for the /components
  docs site. The index renders cards grouped by category from this list; each
  entry has its own page at /components/<slug> with usage terms + live examples.
  Add an entry here, add the matching page, and the index picks it up. Status
  reflects disk reality, not intent.
*/

export type DocStatus = 'stable' | 'baseline' | 'pending' | 'planned';

export interface ComponentEntry {
  slug: string;
  name: string;
  category: string;
  status: DocStatus;
  summary: string;
}

// Display order for the library index.
export const categoryOrder = [
  'Foundations',
  'Primitives',
  'Cards',
  'Composed blocks',
  'Motion',
] as const;

export const docStatusMeta: Record<
  DocStatus,
  { label: string; dot: string; text: string; bg: string }
> = {
  stable: { label: 'Stable', dot: '#008753', text: '#008753', bg: 'rgba(0,135,83,0.10)' },
  baseline: { label: 'Baseline', dot: '#d97706', text: '#b45309', bg: 'rgba(217,119,6,0.12)' },
  pending: { label: 'Pending approval', dot: '#012169', text: '#012169', bg: 'rgba(1,33,105,0.10)' },
  planned: { label: 'Planned', dot: '#718096', text: '#718096', bg: 'rgba(113,128,150,0.12)' },
};

export const componentLibrary: ComponentEntry[] = [
  // Foundations
  {
    slug: 'colors',
    name: 'Color tokens',
    category: 'Foundations',
    status: 'stable',
    summary: 'Brand, neutral, and night palettes. The gradient is the identity, used with intent.',
  },
  {
    slug: 'typography',
    name: 'Typography',
    category: 'Foundations',
    status: 'stable',
    summary: 'Barlow for headings, Inter for body. One consistent type scale.',
  },
  {
    slug: 'icons',
    name: 'Icons',
    category: 'Foundations',
    status: 'stable',
    summary: 'Hybrid system: Lucide for general UI, bespoke motifs for the seven passions. Never emoji.',
  },
  // Primitives
  {
    slug: 'buttons',
    name: 'Buttons',
    category: 'Primitives',
    status: 'stable',
    summary: 'Solid green primary everywhere. The gradient is a one-off, reserved for the Home hero.',
  },
  {
    slug: 'status-badge',
    name: 'Status badge',
    category: 'Primitives',
    status: 'stable',
    summary: 'Honest build status: shipped, building, planned, idea. One color logic, reused everywhere.',
  },
  {
    slug: 'badges',
    name: 'Badges & tags',
    category: 'Primitives',
    status: 'stable',
    summary: 'shadcn badge variants for labels and categories. Not for build status.',
  },
  {
    slug: 'interactive-primitives',
    name: 'Interactive primitives',
    category: 'Primitives',
    status: 'stable',
    summary: 'Tabs, accordion, tooltip, dialog. shadcn, themed, hydrated as one React island.',
  },
  // Cards
  {
    slug: 'card',
    name: 'Card',
    category: 'Cards',
    status: 'stable',
    summary: 'The general A/C hybrid surface card. Clean top, theme-aware, accent-driven hover glow.',
  },
  // Composed blocks
  {
    slug: 'stat-strip',
    name: 'StatStrip',
    category: 'Composed blocks',
    status: 'stable',
    summary: 'A row of real numbers with labels and notes. Accent-driven. No fake metrics.',
  },
  {
    slug: 'favorite-card',
    name: 'FavoriteCard',
    category: 'Composed blocks',
    status: 'stable',
    summary: 'Title, rating, tags, why, meta. Built on the A/C card, theme-aware, accent-driven.',
  },
  {
    slug: 'feature-block',
    name: 'FeatureBlock',
    category: 'Composed blocks',
    status: 'stable',
    summary: 'The Athlee-style featured callout on the A/C surface. Theme-aware, solid-green CTA.',
  },
  {
    slug: 'trivia',
    name: 'Trivia',
    category: 'Composed blocks',
    status: 'stable',
    summary: 'Interactive question with reveal and score. A/C surface, theme-aware. Feeds the Play layer.',
  },
  // Motion
  {
    slug: 'motion',
    name: 'Motion',
    category: 'Motion',
    status: 'stable',
    summary: 'Scroll reveal, hover lift, gradient sweep. All respect prefers-reduced-motion.',
  },
];

export function getEntry(slug: string): ComponentEntry {
  const entry = componentLibrary.find((c) => c.slug === slug);
  if (!entry) throw new Error(`Unknown component library slug: ${slug}`);
  return entry;
}

export function byCategory(): { category: string; items: ComponentEntry[] }[] {
  return categoryOrder
    .map((category) => ({
      category,
      items: componentLibrary.filter((c) => c.category === category),
    }))
    .filter((g) => g.items.length > 0);
}
