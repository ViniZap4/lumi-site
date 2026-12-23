// Build step: one HTML file per route and language, with that page's
// <html lang>, title, description, canonical, hreflang alternates, Open
// Graph locale and JSON-LD inLanguage baked in. Crawlers and link
// previews get the right language without running JS; the app then
// keeps the same tags current while you navigate. Each file also
// modulepreloads its language's catalog (and its doc page), so the
// first paint never waits on a second round trip. Also writes the
// sitemap with every language's URL and its alternates.
import type { Plugin } from 'vite';
import type { OutputAsset, OutputBundle } from 'rollup';
import { LOCALES, localePath, type Locale } from '../src/i18n/locales.ts';
import { headFor, BASE, type Head } from '../src/i18n/seo.ts';
import { release } from '../src/lib/release.ts';
import { slugs } from '../src/docs/registry.ts';
import ptBR from '../src/i18n/catalogs/pt-BR.ts';
import en from '../src/i18n/catalogs/en.ts';
import es from '../src/i18n/catalogs/es.ts';
import type { Messages } from '../src/i18n/types.ts';

const catalogs: Record<Locale, Messages> = { 'pt-BR': ptBR, en, es };
const LASTMOD = release.date;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setAttr(html: string, tagRe: string, attr: string, value: string): string {
  const re = new RegExp(`(<${tagRe}[^>]*?\\s${attr}=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`pages: no match for ${tagRe}`);
  return html.replace(re, `$1${esc(value)}$2`);
}

function render(tpl: string, h: Head, m: Messages, preloads: string[]): string {
  let html = tpl.replace(/<html lang="[^"]*"/, `<html lang="${h.lang}"`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(h.title)}</title>`);
  html = setAttr(html, 'meta name="description"', 'content', h.desc);
  html = setAttr(html, 'meta property="og:locale"', 'content', h.ogLocale);
  let i = 0;
  html = html.replace(/(<meta property="og:locale:alternate" content=")[^"]*(")/g, (_, a, b) => `${a}${h.ogLocaleAlt[i++]}${b}`);
  html = setAttr(html, 'meta property="og:title"', 'content', h.title);
  html = setAttr(html, 'meta property="og:description"', 'content', h.ogDesc);
  html = setAttr(html, 'meta property="og:url"', 'content', h.url);
  html = setAttr(html, 'meta property="og:image:alt"', 'content', h.imageAlt);
  html = setAttr(html, 'meta name="twitter:title"', 'content', h.title);
  html = setAttr(html, 'meta name="twitter:description"', 'content', h.ogDesc);
  html = setAttr(html, 'link rel="canonical"', 'href', h.url);
  for (const [lang, url] of h.alternates) html = setAttr(html, `link rel="alternate" hreflang="${lang}"`, 'href', url);
  html = html.replace(/"softwareVersion": "[^"]*"/, `"softwareVersion": "${release.version}"`);
  html = html.replace(/"inLanguage": "[^"]*"/, `"inLanguage": "${h.lang}"`);
  html = html.replace(/("@type": "SoftwareApplication",\s*"name": "lumi",\s*"description": ")[^"]*(")/, `$1${h.jsonLdDesc.replace(/"/g, '\\"')}$2`);
  html = html.replace(/(<p id="noscript"[^>]*>)[^<]*/, `$1${esc(m.meta.noscript)} `);
  const links = preloads.map((f) => `\n    <link rel="modulepreload" crossorigin href="/${f}">`).join('');
  return html.replace(/\n\s*<\/head>/, `${links}\n  </head>`);
}

/** The chunk built from a module ending in `suffix`, plus the chunks it
 *  imports statically (e.g. the shared English app UI), minus the entry. */
function chunkFor(bundle: OutputBundle, suffix: string): string[] {
  for (const c of Object.values(bundle)) {
    if (c.type === 'chunk' && c.facadeModuleId?.endsWith(suffix)) {
      return [c.fileName, ...c.imports.filter((f) => !(bundle[f] as { isEntry?: boolean }).isEntry)];
    }
  }
  throw new Error(`pages: no chunk for ${suffix}`);
}

export function routes(): { locale: Locale; rest: string }[] {
  const rests = ['/', ...slugs.map((s) => `/docs/${s}`)];
  return LOCALES.flatMap((locale) => rests.map((rest) => ({ locale, rest })));
}

export function sitemap(): string {
  const urls = ['/', ...slugs.map((s) => `/docs/${s}`)].flatMap((rest) =>
    LOCALES.map((l) => {
      const loc = (x: Locale) => BASE + (localePath(x, rest) === '/' ? '/' : localePath(x, rest));
      const alts = [...LOCALES.map((x) => `    <xhtml:link rel="alternate" hreflang="${x}" href="${loc(x)}"/>`), `    <xhtml:link rel="alternate" hreflang="x-default" href="${loc('pt-BR')}"/>`];
      return `  <url>\n    <loc>${loc(l)}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n    <priority>${rest === '/' ? '1.0' : '0.8'}</priority>\n${alts.join('\n')}\n  </url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

export default function pages(): Plugin {
  return {
    name: 'lumi-site-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html'] as OutputAsset | undefined;
      if (!index) throw new Error('pages: index.html missing from the bundle');
      const tpl = String(index.source);
      for (const { locale, rest } of routes()) {
        const m = catalogs[locale];
        const pre = chunkFor(bundle, `/i18n/catalogs/${locale}.ts`);
        if (rest !== '/') pre.push(...chunkFor(bundle, `/docs/pages/${locale}/${rest.slice(6)}.svelte`), ...chunkFor(bundle, `/i18n/catalogs/docs-${locale}.ts`));
        const html = render(tpl, headFor(locale, rest, m), m, [...new Set(pre)]);
        const path = localePath(locale, rest);
        if (path === '/') index.source = html;
        else this.emitFile({ type: 'asset', fileName: `${path.slice(1)}/index.html`, source: html });
      }
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() });
    },
  };
}
