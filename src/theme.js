export const ACCENTS = {
  blue: { label: 'Небесный', value: '#2aabee', ink: '#ffffff' },
  violet: { label: 'Лавандовый', value: '#8b7cf6', ink: '#ffffff' },
  mint: { label: 'Мятный', value: '#25c9a5', ink: '#04271f' },
  orange: { label: 'Персиковый', value: '#ff9257', ink: '#2b1406' },
};

export const THEMES = {
  dark: {
    page: '#071018',
    pageDeep: '#040a10',
    surface: '#0c1822',
    surfaceRaised: '#10202d',
    surfaceSoft: '#0a141d',
    text: '#edf7fc',
    muted: '#8aa3b4',
    faint: '#607989',
    line: 'rgba(255, 255, 255, 0.085)',
    lineStrong: 'rgba(255, 255, 255, 0.15)',
    shadow: '0 30px 80px rgba(0, 0, 0, 0.5)',
    grid: 'rgba(135, 206, 250, 0.065)',
    frame: '#111c25',
    tg: {
      '--tg-theme-bg-color': '#071018',
      '--tg-theme-secondary-bg-color': '#0a141d',
      '--tg-theme-section-bg-color': '#0e1b26',
      '--tg-theme-text-color': '#edf7fc',
      '--tg-theme-hint-color': '#8aa3b4',
      '--tg-theme-section-header-text-color': '#7d98a9',
      '--tg-theme-subtitle-text-color': '#7d98a9',
      '--tg-theme-header-bg-color': '#071018',
      '--tg-theme-destructive-text-color': '#ff7b85',
      '--tgui--divider': 'rgba(255, 255, 255, 0.075)',
      '--tgui--outline': 'rgba(255, 255, 255, 0.07)',
    },
  },
  light: {
    page: '#f3f8fb',
    pageDeep: '#e8f1f7',
    surface: '#ffffff',
    surfaceRaised: '#ffffff',
    surfaceSoft: '#eef5f9',
    text: '#0b1a24',
    muted: '#5e7686',
    faint: '#8399a7',
    line: 'rgba(9, 30, 44, 0.1)',
    lineStrong: 'rgba(9, 30, 44, 0.17)',
    shadow: '0 30px 80px rgba(20, 62, 88, 0.14)',
    grid: 'rgba(18, 90, 130, 0.075)',
    frame: '#dfeaf2',
    tg: {
      '--tg-theme-bg-color': '#f3f8fb',
      '--tg-theme-secondary-bg-color': '#eaf2f7',
      '--tg-theme-section-bg-color': '#ffffff',
      '--tg-theme-text-color': '#0b1a24',
      '--tg-theme-hint-color': '#5e7686',
      '--tg-theme-section-header-text-color': '#5e7686',
      '--tg-theme-subtitle-text-color': '#5e7686',
      '--tg-theme-header-bg-color': '#f3f8fb',
      '--tg-theme-destructive-text-color': '#d93843',
      '--tgui--divider': 'rgba(9, 30, 44, 0.09)',
      '--tgui--outline': 'rgba(9, 30, 44, 0.075)',
    },
  },
};

export function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = window.localStorage.getItem('tgui-showcase-theme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    /* localStorage may be unavailable */
  }
  return 'dark';
}

export function createRootStyle(theme, accentKey) {
  const palette = THEMES[theme];
  const accent = ACCENTS[accentKey] ?? ACCENTS.blue;
  return {
    '--page': palette.page,
    '--page-deep': palette.pageDeep,
    '--surface': palette.surface,
    '--surface-raised': palette.surfaceRaised,
    '--surface-soft': palette.surfaceSoft,
    '--text': palette.text,
    '--muted': palette.muted,
    '--faint': palette.faint,
    '--line': palette.line,
    '--line-strong': palette.lineStrong,
    '--page-shadow': palette.shadow,
    '--grid': palette.grid,
    '--device-frame': palette.frame,
    '--accent': accent.value,
    '--accent-text':
      theme === 'light'
        ? `color-mix(in srgb, ${accent.value} 68%, #061b26)`
        : accent.value,
    '--accent-ink': accent.ink,
    '--accent-soft': `color-mix(in srgb, ${accent.value} 13%, transparent)`,
    '--accent-line': `color-mix(in srgb, ${accent.value} 38%, transparent)`,
    '--tg-theme-button-color': accent.value,
    '--tg-theme-button-text-color': accent.ink,
    '--tg-theme-accent-text-color': accent.value,
    '--tg-theme-link-color': accent.value,
    ...palette.tg,
  };
}
