export const PALETTE_TOKENS = {
  navy: '#0b1d42',
  raised: '#142447',
  night: '#071329',
  ink: '#171b27',
  red: '#a8131e',
  darkRed: '#c21f2b',
  rust: '#7b1e28',
  gold: '#b8862d',
  darkGold: '#d6a64c',
  amber: '#f5d294',
  warm: '#6e4a22',
  mist: '#f7f2e8',
  pale: '#efe4d2',
  white: '#fffdf7',
  slate: '#55505a',
  steel: '#b9ad9b',
  darkSilver: '#d5c8b4',
  line: '#e7dcc8',
  darkline: '#34415e',
  darkNavyBorder: '#3b4b6c',
} as const;

export type ThemeMode = 'light' | 'dark';
export const THEME_STORAGE_KEY = 'cdwa-theme';
