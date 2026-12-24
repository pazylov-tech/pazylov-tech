/** Wallpaper packs: the Wallpapers page and each pack's own page read from here. */

export type Wallpaper = {
  name: string;
  /** Image in /public, 16:10. Leave out while the wallpaper is not ready ("Coming soon"). */
  src?: string;
};

export type Pack = {
  /** URL part: /wallpapers/<slug>. Leave out for a pack with no page yet. */
  slug?: string;
  name: string;
  count: number;
  description?: string;
  /**
   * Wallpapers in order. Every one with an image also shows on the pack card
   * (2+ slide automatically), so adding a wallpaper here is all it takes.
   */
  wallpapers: Wallpaper[];
  /** Checkout link. Leave out until payments are set up. */
  buyUrl?: string;
  /** Teaser card for a pack that is still being made: no previews, count or price. */
  soon?: boolean;
};

export const price = '$1.99';

export const packs: Pack[] = [
  {
    slug: 'jujutsu-kaisen',
    name: 'Jujutsu Kaisen',
    count: 4,
    description: 'Four scenes from Jujutsu Kaisen, reimagined as widescreen wallpapers for your laptop and desktop.',
    wallpapers: [
      { name: 'The Strongest', src: 'images/wallpapers/the-strongest.jpg' },
      { name: 'Cursed Bloom', src: 'images/wallpapers/cursed-bloom.jpg' },
      { name: 'Honored One', src: 'images/wallpapers/honored-one.jpg' },
      { name: 'After the Rain', src: 'images/wallpapers/after-the-rain.jpg' },
    ],
  },
  {
    slug: 'solo-leveling',
    name: 'Solo Leveling',
    count: 4,
    description: 'Four scenes from Solo Leveling, reimagined as widescreen wallpapers for your laptop and desktop.',
    wallpapers: [
      { name: 'Loyal Commander', src: 'images/wallpapers/loyal-commander.jpg' },
      { name: 'Last One Standing', src: 'images/wallpapers/last-one-standing.jpg' },
      { name: 'After Hours', src: 'images/wallpapers/after-hours.jpg' },
      { name: 'The Final Gate', src: 'images/wallpapers/the-final-gate.jpg' },
    ],
  },
  // Teaser for the next pack: give it a name, slug and wallpapers and drop `soon` when it is ready.
  { name: 'Next pack', count: 4, wallpapers: [], soon: true },
];
