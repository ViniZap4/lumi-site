// The latest release, linked (never hotlinked or mirrored). Update with
// each release: `gh release view -R ViniZap4/lumi`. While `tag` is a
// pre-release, `stable` names the last stable one, linked beside it.
import type { Locale } from '../i18n/locales.ts';

const tag: string = 'v0.5.0-rc3';
const stable = 'v0.4.12';
const base = `https://github.com/ViniZap4/lumi/releases/download/${tag}/`;

export interface Asset {
  os: string;
  /** Plain text, or per language when it needs words. */
  what: string | Record<Locale, string>;
  file: string;
}

export const release = {
  tag,
  version: tag.slice(1),
  /** Publication day (ISO); format with releaseDate(locale). */
  date: '2026-12-23',
  prerelease: tag.includes('-'),
  stable: { tag: stable, page: `https://github.com/ViniZap4/lumi/releases/tag/${stable}` },
  page: `https://github.com/ViniZap4/lumi/releases/tag/${tag}`,
  sums: 'SHA256SUMS.txt',
  url: (file: string) => base + file,
  assets: [
    {
      os: 'macOS',
      what: {
        'pt-BR': 'App universal (Apple Silicon + Intel), macOS 26+',
        en: 'Universal app (Apple Silicon + Intel), macOS 26+',
        es: 'App universal (Apple Silicon + Intel), macOS 26+',
      },
      file: `Lumi_${tag}_macos_universal.dmg`,
    },
    { os: 'Terminal · macOS', what: 'Apple Silicon (arm64)', file: `lumi-tui_${tag}_darwin_arm64.tar.gz` },
    { os: 'Terminal · macOS', what: 'Intel (amd64)', file: `lumi-tui_${tag}_darwin_amd64.tar.gz` },
    { os: 'Terminal · Linux', what: 'x86_64', file: `lumi-tui_${tag}_linux_amd64.tar.gz` },
    { os: 'Terminal · Linux', what: 'ARM64', file: `lumi-tui_${tag}_linux_arm64.tar.gz` },
    { os: 'Terminal · Windows', what: 'x86_64', file: `lumi-tui_${tag}_windows_amd64.zip` },
  ] as Asset[],
};

/** "23 de dezembro de 2026" · "December 23, 2026" · "23 de diciembre de 2026". */
export function releaseDate(locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-419' : locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(release.date + 'T12:00:00Z'),
  );
}

export function assetWhat(a: Asset, locale: Locale): string {
  return typeof a.what === 'string' ? a.what : a.what[locale];
}
