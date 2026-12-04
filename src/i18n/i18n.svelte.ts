// The current language and its catalog, as runes state. main.ts loads
// the catalog for the URL's language *before* mounting, so the first
// paint is already in the right language (no swap, no layout shift).
// Catalogs are separate chunks; only the visited language is fetched.
import { DEFAULT_LOCALE, localePath, type Locale } from './locales.ts';
import type { DocsDiagrams, Messages } from './types.ts';

const loaders: Record<Locale, () => Promise<{ default: Messages }>> = {
  'pt-BR': () => import('./catalogs/pt-BR.ts'),
  en: () => import('./catalogs/en.ts'),
  es: () => import('./catalogs/es.ts'),
};

const cache = new Map<Locale, Messages>();

export async function loadCatalog(l: Locale): Promise<Messages> {
  const hit = cache.get(l);
  if (hit) return hit;
  const m = (await loaders[l]()).default;
  cache.set(l, m);
  return m;
}

const docsLoaders: Record<Locale, () => Promise<{ default: DocsDiagrams }>> = {
  'pt-BR': () => import('./catalogs/docs-pt-BR.ts'),
  en: () => import('./catalogs/docs-en.ts'),
  es: () => import('./catalogs/docs-es.ts'),
};
const docsCache = new Map<Locale, DocsDiagrams>();

/** The docs-only diagram text; DocsView awaits it with the page chunk. */
export async function loadDocsDiagrams(l: Locale): Promise<DocsDiagrams> {
  const hit = docsCache.get(l);
  if (hit) return hit;
  const d = (await docsLoaders[l]()).default;
  docsCache.set(l, d);
  return d;
}

export const i18n: { locale: Locale; m: Messages; dd: DocsDiagrams | null } = $state({
  locale: DEFAULT_LOCALE,
  m: undefined as unknown as Messages,
  dd: null,
});

export function setLocale(l: Locale, m: Messages): void {
  if (l !== i18n.locale) i18n.dd = null;
  i18n.locale = l;
  i18n.m = m;
}

/** An internal path in the current language: href('/docs/ia'). */
export function href(path: string): string {
  return localePath(i18n.locale, path);
}

/** Catalog markup with its internal links ("/docs/…", "/#…") moved
 *  under the current language's prefix. Only for catalog strings. */
export function rich(html: string): string {
  if (i18n.locale === DEFAULT_LOCALE) return html;
  return html.replace(/href="(\/[^"]*)"/g, (_, p: string) => `href="${localePath(i18n.locale, p)}"`);
}
