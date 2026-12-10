// Theme catalogue, copied from lumi-web src/lib/themes.ts (= tui-client
// theme/builtin.go = LumiTheme.swift). Same 12 themes, same colours;
// only the display names are the site's. Keep in sync by hand.
// Exception (LUMI-195): the four light themes are re-tuned for the web
// (page-white backgrounds, AA text and accents); the dark ones are identical.

export type ThemeMode = 'dark' | 'light' | 'auto';

export interface Theme {
  name: string;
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

/** The picker groups themes like the apps: classics, then identity. */
export const themeGroups: { id: 'classic' | 'identity'; names: string[] }[] = [
  { id: 'classic', names: ['tokyo-night', 'tokyo-day', 'catppuccin-mocha', 'catppuccin-latte', 'dracula', 'obsidian'] },
  { id: 'identity', names: ['lgbt-dark', 'lgbt-light', 'trans-dark', 'trans-light', 'transfem', 'transmasc'] },
];

export const themes: Record<string, Theme> = {
  'tokyo-night': {
    name: 'Tokyo Night',
    isDark: true,
    primary: '#7aa2f7',
    secondary: '#bb9af7',
    accent: '#7dcfff',
    muted: '#565f89',
    background: '#1a1b26',
    selectedBg: '#292e42',
    overlayBg: '#16161e',
    text: '#c0caf5',
    textDim: '#565f89',
    border: '#3b4261',
    separator: '#292e42',
    error: '#f7768e',
    warning: '#e0af68',
    info: '#7dcfff',
    logoColors: ['#7aa2f7', '#7dcfff', '#bb9af7', '#7aa2f7', '#7dcfff', '#bb9af7'],
  },
  'tokyo-day': {
    name: 'Tokyo Day',
    isDark: false,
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
  },
  'catppuccin-mocha': {
    name: 'Catppuccin Mocha',
    isDark: true,
    primary: '#cba6f7',
    secondary: '#89b4fa',
    accent: '#f5c2e7',
    muted: '#6c7086',
    background: '#1e1e2e',
    selectedBg: '#313244',
    overlayBg: '#181825',
    text: '#cdd6f4',
    textDim: '#6c7086',
    border: '#45475a',
    separator: '#313244',
    error: '#f38ba8',
    warning: '#f9e2af',
    info: '#89dceb',
    logoColors: ['#cba6f7', '#f5c2e7', '#89b4fa', '#cba6f7', '#f5c2e7', '#89b4fa'],
  },
  'catppuccin-latte': {
    name: 'Catppuccin Latte',
    isDark: false,
    primary: '#8839ef',
    secondary: '#1a5be0',
    accent: '#b9208f',
    muted: '#6b7390',
    background: '#eff1f5',
    selectedBg: '#dce0e8',
    overlayBg: '#f8f9fb',
    text: '#4c4f69',
    textDim: '#656880',
    border: '#bcc0cc',
    separator: '#dce0e8',
    error: '#d20f39',
    warning: '#9a5700',
    info: '#0b6f9e',
    logoColors: ['#8839ef', '#ea76cb', '#1e66f5', '#8839ef', '#ea76cb', '#1e66f5'],
  },
  'dracula': {
    name: 'Dracula',
    isDark: true,
    primary: '#bd93f9',
    secondary: '#8be9fd',
    accent: '#ff79c6',
    muted: '#6272a4',
    background: '#282a36',
    selectedBg: '#44475a',
    overlayBg: '#21222c',
    text: '#f8f8f2',
    textDim: '#6272a4',
    border: '#44475a',
    separator: '#44475a',
    error: '#ff5555',
    warning: '#f1fa8c',
    info: '#8be9fd',
    logoColors: ['#bd93f9', '#ff79c6', '#8be9fd', '#bd93f9', '#ff79c6', '#8be9fd'],
  },
  'lgbt-dark': {
    name: 'LGBT escuro',
    isDark: true,
    primary: '#ff6b6b',
    secondary: '#ffd93d',
    accent: '#6bcb77',
    muted: '#7f8c8d',
    background: '#1a1a2e',
    selectedBg: '#2d2d44',
    overlayBg: '#141425',
    text: '#ecf0f1',
    textDim: '#7f8c8d',
    border: '#3d3d5c',
    separator: '#2d2d44',
    error: '#ff6b6b',
    warning: '#ffd93d',
    info: '#4ecdc4',
    logoColors: ['#ff6b6b', '#ff8e53', '#ffd93d', '#6bcb77', '#4ecdc4', '#9b59b6'],
  },
  'lgbt-light': {
    name: 'LGBT claro',
    isDark: false,
    primary: '#c1121f',
    secondary: '#a85a14',
    accent: '#1f7a6f',
    muted: '#6b7390',
    background: '#f6f4f0',
    selectedBg: '#e8e3da',
    overlayBg: '#fffdfa',
    text: '#264653',
    textDim: '#586573',
    border: '#c9c2b6',
    separator: '#e8e3da',
    error: '#c62836',
    warning: '#a8481a',
    info: '#1f7a6f',
    logoColors: ['#e63946', '#e76f51', '#f4a261', '#2a9d8f', '#264653', '#6a4c93'],
  },
  'trans-dark': {
    name: 'Trans escuro',
    isDark: true,
    primary: '#5bcefa',
    secondary: '#f5a9b8',
    accent: '#ffffff',
    muted: '#7f8c8d',
    background: '#1a1a2e',
    selectedBg: '#2d2d44',
    overlayBg: '#141425',
    text: '#ecf0f1',
    textDim: '#7f8c8d',
    border: '#3d3d5c',
    separator: '#2d2d44',
    error: '#ff6b6b',
    warning: '#ffd93d',
    info: '#5bcefa',
    logoColors: ['#5bcefa', '#f5a9b8', '#ffffff', '#f5a9b8', '#5bcefa', '#ffffff'],
  },
  'trans-light': {
    name: 'Trans claro',
    isDark: false,
    primary: '#0a6f99',
    secondary: '#b8456a',
    accent: '#333333',
    muted: '#6b7390',
    background: '#f3f6f9',
    selectedBg: '#e1e9f0',
    overlayBg: '#ffffff',
    text: '#2b2d42',
    textDim: '#586176',
    border: '#c3cddb',
    separator: '#e1e9f0',
    error: '#c62836',
    warning: '#a8481a',
    info: '#0a6f99',
    logoColors: ['#5bcefa', '#f5a9b8', '#333333', '#f5a9b8', '#5bcefa', '#333333'],
  },
  'transfem': {
    name: 'Transfem',
    isDark: true,
    primary: '#f4a7b9',
    secondary: '#c9b1e8',
    accent: '#87ceeb',
    muted: '#7a6e7e',
    background: '#1a1520',
    selectedBg: '#2e2238',
    overlayBg: '#130f1a',
    text: '#f0e6f6',
    textDim: '#7a6e7e',
    border: '#3d2e4a',
    separator: '#2e2238',
    error: '#ff6b8a',
    warning: '#ffd6a5',
    info: '#87ceeb',
    logoColors: ['#87ceeb', '#f4a7b9', '#f0e6f6', '#f4a7b9', '#87ceeb', '#c9b1e8'],
  },
  'transmasc': {
    name: 'Transmasc',
    isDark: true,
    primary: '#5ba3d9',
    secondary: '#f4a7b9',
    accent: '#d8eaf8',
    muted: '#6e7a8a',
    background: '#0f1820',
    selectedBg: '#1c2e3f',
    overlayBg: '#0a1018',
    text: '#ddeeff',
    textDim: '#6e7a8a',
    border: '#2a4060',
    separator: '#1c2e3f',
    error: '#ff7096',
    warning: '#ffd6a5',
    info: '#5ba3d9',
    logoColors: ['#5ba3d9', '#d8eaf8', '#f4a7b9', '#5ba3d9', '#d8eaf8', '#f4a7b9'],
  },
  'obsidian': {
    name: 'Obsidian',
    isDark: true,
    primary: '#a882ff',
    secondary: '#7c6f9e',
    accent: '#c792ea',
    muted: '#5c5c5c',
    background: '#1e1e1e',
    selectedBg: '#2d2d2d',
    overlayBg: '#161616',
    text: '#dcddde',
    textDim: '#5c5c5c',
    border: '#3c3c3c',
    separator: '#2d2d2d',
    error: '#e05561',
    warning: '#d19a66',
    info: '#56b6c2',
    logoColors: ['#a882ff', '#c792ea', '#7c6f9e', '#a882ff', '#c792ea', '#7c6f9e'],
  },
};

const SETTINGS_KEY = 'lumi-site-theme-settings';
/** Resolved CSS variables, read by the inline script in index.html so
 *  the first paint already has the visitor's theme (no flash). */
const VARS_KEY = 'lumi-site-theme-vars';

export function themeVars(t: Theme): Record<string, string> {
  const v: Record<string, string> = {
    '--color-primary': t.primary,
    '--color-secondary': t.secondary,
    '--color-accent': t.accent,
    '--color-muted': t.muted,
    '--color-background': t.background,
    '--color-selected-bg': t.selectedBg,
    '--color-overlay-bg': t.overlayBg,
    '--color-text': t.text,
    '--color-text-dim': t.textDim,
    '--color-border': t.border,
    '--color-separator': t.separator,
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
