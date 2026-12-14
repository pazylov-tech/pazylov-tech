export const languages = { en: 'EN' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/** Page keys. '' is the home page. */
export type PageSlug = '' | 'about' | 'projects' | 'wallpapers';

/** Build a link to a page in a language, respecting the site's base path. */
export function pagePath(lang: Lang, slug: PageSlug = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  const path = `${prefix}/${slug}`;
  return `${base}${path === '/' ? '/' : path.replace(/\/$/, '')}` || '/';
}

/** Link to a file in /public, respecting the base path. */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export const ui = {
  en: {
    'site.title': 'Toichubek Pazylov',
    'site.description':
      'Toichubek Pazylov, a software engineer in Bishkek building iOS apps.',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.label': 'Main',
    'theme.toggle': 'Toggle dark and light mode',

    'home.statement': 'Welcome to my professional journey',
    'home.intro.before': 'I’m Toichubek Pazylov, a software engineer in Bishkek. I’m currently working on',
    'home.intro.middle': ', a social app for book lovers. Check out my other projects on my',
    'home.intro.after': ' profile.',
    'home.socials': 'Social links',
    'home.photos': 'Photos',
    'home.photo': 'Photo',

    'wp.eyebrow': 'Wallpaper packs',
    'wp.title': 'Anime-styled wallpapers for your laptop and desktop',
    'wp.text': 'Anime scenes, reimagined and carefully crafted by me. $1.99 each.',
    'wp.cta': 'Browse packs',
    'wp.item': 'Wallpaper',

    'soon.text': 'This page is on its way.',
    'soon.back': 'Back home',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}
