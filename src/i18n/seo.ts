// Head tags for one route in one language. Shared by the running app
// (App.svelte updates the live <head> on navigation) and the build
// (vite.config.ts writes one HTML file per route with these baked in,
// so crawlers and link previews see the right language without JS).
import { LOCALES, OG_LOCALE, localePath, type Locale } from './locales.ts';
import type { Messages } from './types.ts';

export const BASE = 'https://lumi-note.vercel.app';

export interface Head {
  lang: Locale;
  title: string;
  desc: string;
  ogDesc: string;
  url: string;
  ogLocale: string;
  ogLocaleAlt: string[];
  imageAlt: string;
  jsonLdDesc: string;
  /** hreflang → absolute URL, including x-default (pt-BR). */
  alternates: [string, string][];
}

/** `rest` is "/" or "/docs/<slug>" (no language prefix). */
export function headFor(locale: Locale, rest: string, m: Messages): Head {
  const slug = rest.startsWith('/docs/') ? rest.slice(6) : '';
  const page = slug ? m.docs.pages[slug as keyof Messages['docs']['pages']] : undefined;
  const title = page ? `${page.title} — ${m.meta.docsSuffix}` : m.meta.homeTitle;
  const desc = page ? page.summary : m.meta.homeDesc;
  const abs = (l: Locale) => BASE + (localePath(l, rest) === '/' ? '/' : localePath(l, rest));
  return {
    lang: locale,
    title,
    desc,
    ogDesc: page ? page.summary : m.meta.ogDesc,
    url: abs(locale),
    ogLocale: OG_LOCALE[locale],
    ogLocaleAlt: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
    imageAlt: m.meta.ogImageAlt,
    jsonLdDesc: m.meta.jsonLdDesc,
    alternates: [...LOCALES.map((l) => [l, abs(l)] as [string, string]), ['x-default', abs('pt-BR')]],
  };
}
