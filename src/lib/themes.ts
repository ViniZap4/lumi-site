// The 73 themes of the apps (themes-data.ts, generated from the shared
// catalogue docs/SPEC-THEMES.md §8.0), same names and colours, by family.
// Exception (LUMI-195): tokyo-day, the site's light default, is re-tuned for
// the web (page-white background, AA text and accents).
import { ROWS, type Family } from './themes-data.ts';

export type ThemeMode = 'dark' | 'light' | 'auto';

export interface Theme {
  name: string;
  nameEn: string;
  isDark: boolean;
  primary: string;
  secondary: string;
  accent: string;
  muted: string;
  background: string;
  selectedBg: string;
  overlayBg: string;
  text: string;
  textDim: string;
  border: string;
  separator: string;
  success: string;
  error: string;
  warning: string;
  info: string;
  logoColors: string[];
}

export interface ThemeSettings {
  mode: ThemeMode;
  darkName: string;
  lightName: string;
}

/** The picker's groups, in the apps' order. */
export const themeGroups: { id: Family; names: string[] }[] = (['lumi', 'access', 'pride', 'classic'] as const).map((id) => ({
  id,
  names: ROWS.filter((r) => r[4] === id).map((r) => r[0]),
}));

export const themes: Record<string, Theme> = Object.fromEntries(
  ROWS.map(([id, name, nameEn, dark, , colors, logo]) => {
    const all = (s: string): string[] => (s.match(/.{6}/g) ?? []).map((c) => '#' + c);
    const [background, overlayBg, selectedBg, text, textDim, muted, border, separator, primary, secondary, accent, success, warning, error, info] = all(colors);
    return [id, { name, nameEn, isDark: dark === 1, background, overlayBg, selectedBg, text, textDim, muted, border, separator, primary, secondary, accent, success, warning, error, info, logoColors: all(logo) }];
  }),
);
Object.assign(themes['tokyo-day'], {
  primary: '#1f5bc4',
  secondary: '#7a3fd1',
  accent: '#00688a',
  muted: '#6b7390',
  background: '#e9ebf2',
  selectedBg: '#d6dbea',
  overlayBg: '#f6f7fb',
  text: '#1f2a55',
  textDim: '#545c80',
  border: '#b3bad6',
  separator: '#d6dbea',
  error: '#c4174c',
  warning: '#7a5a1e',
  info: '#00688a',
  logoColors: ['#2e7de9', '#007197', '#9854f1', '#2e7de9', '#007197', '#9854f1'],
  success: '#2e7d32',
} satisfies Partial<Theme>);

const SETTINGS_KEY = 'lumi-site-theme-settings';
/** Resolved CSS variables, read by the inline script in index.html so
 *  the first paint already has the visitor's theme (no flash). */
const VARS_KEY = 'lumi-site-theme-vars';

const rgb = (h: string): number[] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

function luminance(h: string): number {
  const [r, g, b] = rgb(h).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** `color`, moved toward white (dark themes) or black only as far as it
 *  takes to reach `min` contrast on the background. Like the apps, the
 *  correction happens when drawing; the catalogue stays as published. */
function legible(color: string, t: Theme, min: number): string {
  const bg = luminance(t.background);
  const to = t.isDark ? 255 : 0;
  for (let k = 0; k < 1; k += 0.04) {
    const c = '#' + rgb(color).map((v) => Math.round(v + (to - v) * k).toString(16).padStart(2, '0')).join('');
    const l = luminance(c);
    if ((Math.max(l, bg) + 0.05) / (Math.min(l, bg) + 0.05) >= min) return c;
  }
  return t.isDark ? '#ffffff' : '#000000';
}

export function themeVars(t: Theme): Record<string, string> {
  const v: Record<string, string> = {
    '--color-primary': legible(t.primary, t, 4.5),
    '--color-secondary': t.secondary,
    '--color-accent': t.accent,
    '--color-muted': t.muted,
    '--color-background': t.background,
    '--color-selected-bg': t.selectedBg,
    '--color-overlay-bg': t.overlayBg,
    // The site's quiet inks are mixed from the text, so it needs room.
    '--color-text': legible(t.text, t, 8),
    '--color-text-dim': t.textDim,
    '--color-border': t.border,
    '--color-separator': t.separator,
    '--color-success': t.success,
    '--color-error': t.error,
    '--color-warning': t.warning,
    '--color-info': t.info,
  };
  t.logoColors.forEach((c, i) => (v[`--color-logo-${i}`] = c));
  return v;
}

export function applyTheme(name: string): void {
  const t = themes[name];
  if (!t) return;
  const root = document.documentElement;
  const vars = themeVars(t);
  for (const [k, val] of Object.entries(vars)) root.style.setProperty(k, val);
  root.dataset.theme = t.isDark ? 'dark' : 'light';
  root.style.colorScheme = t.isDark ? 'dark' : 'light';
  try {
    localStorage.setItem(VARS_KEY, JSON.stringify({ theme: root.dataset.theme, vars }));
  } catch {
    /* private mode: the theme still applies for this visit */
  }
}

export function systemIsDark(): boolean {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return true;
  }
}

export function resolveTheme(mode: ThemeMode, darkName: string, lightName: string): string {
  if (mode === 'dark') return darkName;
  if (mode === 'light') return lightName;
  return systemIsDark() ? darkName : lightName;
}

export function loadThemeSettings(): ThemeSettings {
  try {
    const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? 'null');
    if (s && s.mode && themes[s.darkName] && themes[s.lightName]) return s;
  } catch {
    /* fall through to the default */
  }
  // Default, like the apps: follow the system.
  return { mode: 'auto', darkName: 'tokyo-night', lightName: 'tokyo-day' };
}

export function saveThemeSettings(mode: ThemeMode, darkName: string, lightName: string): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ mode, darkName, lightName }));
  } catch {
    /* not persisted */
  }
}

export function watchSystemTheme(callback: (isDark: boolean) => void): () => void {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const handler = (e: MediaQueryListEvent) => callback(e.matches);
  mq.addEventListener('change', handler);
  return () => mq.removeEventListener('change', handler);
}
