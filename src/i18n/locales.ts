// The site's languages and how they map onto URLs. pt-BR lives at the
// root, the others under a prefix; doc slugs are the same in every
// language, so a page's URL in another language is just a prefix swap.
// Kept tiny and dependency-free: the entry bundle, the build-time page
// generator (vite.config.ts) and the sitemap all import it.

export const LOCALES = ['pt-BR', 'en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'pt-BR';

export const PREFIX: Record<Locale, string> = { 'pt-BR': '', en: '/en', es: '/es' };
export const OG_LOCALE: Record<Locale, string> = { 'pt-BR': 'pt_BR', en: 'en_US', es: 'es_LA' };
/** Each language named in itself, for the switcher. */
export const LANG_NAME: Record<Locale, string> = { 'pt-BR': 'Português', en: 'English', es: 'Español' };
export const LANG_SHORT: Record<Locale, string> = { 'pt-BR': 'PT', en: 'EN', es: 'ES' };

export const STORAGE_KEY = 'lumi-site-lang';

/** "/en/docs/ia" → { locale: 'en', rest: '/docs/ia' }; "/" → pt-BR, "/". */
export function splitPath(pathname: string): { locale: Locale; rest: string } {
  const m = /^\/(en|es)(?=\/|$)(.*)$/.exec(pathname);
  if (!m) return { locale: DEFAULT_LOCALE, rest: pathname || '/' };
  return { locale: m[1] as Locale, rest: m[2] || '/' };
}

/** The same page in `locale`: ("/docs/ia", 'en') → "/en/docs/ia";
 *  ("/", 'en') → "/en"; ("/#baixar", 'es') → "/es#baixar". */
export function localePath(locale: Locale, rest: string): string {
  const p = PREFIX[locale];
  if (!p) return rest || '/';
  if (rest === '/' || rest === '') return p;
  if (rest.startsWith('/#')) return p + rest.slice(1);
  return p + rest;
}

/** The visitor's preferred site language from navigator.languages, or
 *  null when nothing we have matches (pt counts as pt-BR). */
export function preferredLocale(langs: readonly string[]): Locale | null {
  for (const l of langs) {
    const t = l.toLowerCase();
    if (t.startsWith('pt')) return 'pt-BR';
    if (t.startsWith('en')) return 'en';
    if (t.startsWith('es')) return 'es';
  }
  return null;
}

export function storedLocale(): Locale | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return (LOCALES as readonly string[]).includes(v ?? '') ? (v as Locale) : null;
  } catch {
    return null;
  }
}

export function storeLocale(l: Locale): void {
  try {
    localStorage.setItem(STORAGE_KEY, l);
  } catch {
    /* private mode, blocked storage: the choice just isn't remembered */
  }
}
