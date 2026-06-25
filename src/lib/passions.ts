/*
  Passion registry: the single source of truth for the HYBRID icon system
  (decided from the /components A/B). Lucide line icons for general UI;
  bespoke per-passion motifs (src/icons/passion-<id>.svg) for the seven passions.

  Each passion also carries its own accent so pages can feel personal within
  one consistent system (see COMPONENT-AND-MOTION-SPEC.md). The accent values
  here are PROPOSED defaults, tunable per passion with Moses; blocks read the
  accent as a CSS var (--accent), so changing it here re-themes everything.
*/

export type PassionId =
  | 'anime'
  | 'music'
  | 'sports'
  | 'games'
  | 'tech'
  | 'fitness'
  | 'sneakers';

export interface PassionMeta {
  /** Local custom motif, rendered via astro-icon (`<Icon name={motif} />`). */
  motif: string;
  /** Lucide fallback / general-UI glyph for this passion (astro-icon `lucide:` set). */
  lucide: string;
  /** Proposed per-passion accent (hex). Tunable with Moses. */
  accent: string;
}

export const passionMeta: Record<PassionId, PassionMeta> = {
  anime: { motif: 'passion-anime', lucide: 'lucide:tv', accent: '#8b5cf6' },
  music: { motif: 'passion-music', lucide: 'lucide:music', accent: '#ec4899' },
  sports: { motif: 'passion-sports', lucide: 'lucide:dribbble', accent: '#f97316' },
  games: { motif: 'passion-games', lucide: 'lucide:gamepad-2', accent: '#3b82f6' },
  tech: { motif: 'passion-tech', lucide: 'lucide:terminal', accent: '#06b6d4' },
  fitness: { motif: 'passion-fitness', lucide: 'lucide:dumbbell', accent: '#22c55e' },
  sneakers: { motif: 'passion-sneakers', lucide: 'lucide:footprints', accent: '#eab308' },
};

/** Brand green, used as the default accent when a context is not passion-specific. */
export const BRAND_ACCENT = '#008753';

export function getPassionMeta(id: string): PassionMeta {
  return (
    passionMeta[id as PassionId] ?? {
      motif: 'passion-tech',
      lucide: 'lucide:circle',
      accent: BRAND_ACCENT,
    }
  );
}
