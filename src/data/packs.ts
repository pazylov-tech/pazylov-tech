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
};

export const price = '$1.99';

export const packs: Pack[] = [
  {
    slug: 'jujutsu-kaisen',
    name: 'Jujutsu Kaisen',
    count: 5,
    description: 'Five scenes from Jujutsu Kaisen, reimagined as widescreen wallpapers for your laptop and desktop.',
    wallpapers: [
      { name: 'The Strongest', src: 'images/wallpapers/strongest.jpg' },
      { name: 'Cursed Bloom', src: 'images/wallpapers/yuta.jpg' },
      { name: 'Honored One', src: 'images/wallpapers/honored-one.jpg' },
      { name: 'Wallpaper 4' },
      { name: 'Wallpaper 5' },
    ],
  },
  {
    slug: 'solo-leveling',
    name: 'Solo Leveling',
    count: 5,
    description: 'Five scenes from Solo Leveling, reimagined as widescreen wallpapers for your laptop and desktop.',
    wallpapers: [
      { name: 'Loyal Commander', src: 'images/wallpapers/sung-igris.jpg' },
      { name: 'Last One Standing', src: 'images/wallpapers/last-one-standing.jpg' },
      { name: 'Wallpaper 3' },
      { name: 'Wallpaper 4' },
      { name: 'Wallpaper 5' },
    ],
  },
  // Placeholder: swap in a real name and wallpapers.
  { name: 'Pack name 3', count: 5, wallpapers: [] },
];
