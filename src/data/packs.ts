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
  /** Previews on the pack card; 2+ slide automatically. */
  previews: string[];
  /** Wallpapers shown on the pack page, in order. */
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
    previews: ['images/wallpapers/strongest.jpg', 'images/wallpapers/yuta.jpg'],
    wallpapers: [
      { name: 'The Strongest', src: 'images/wallpapers/strongest.jpg' },
      { name: 'Cursed Bloom', src: 'images/wallpapers/yuta.jpg' },
      { name: 'Wallpaper 3' },
      { name: 'Wallpaper 4' },
      { name: 'Wallpaper 5' },
    ],
  },
  {
    slug: 'solo-leveling',
    name: 'Solo Leveling',
    count: 5,
    description: 'Five scenes from Solo Leveling, reimagined as widescreen wallpapers for your laptop and desktop.',
    previews: ['images/wallpapers/sung-igris.jpg'],
    wallpapers: [
      { name: 'Shadow Monarch', src: 'images/wallpapers/sung-igris.jpg' },
      { name: 'Wallpaper 2' },
      { name: 'Wallpaper 3' },
      { name: 'Wallpaper 4' },
      { name: 'Wallpaper 5' },
    ],
  },
  // Placeholder: swap in a real name, previews and wallpapers.
  { name: 'Pack name 3', count: 5, previews: [], wallpapers: [] },
];
