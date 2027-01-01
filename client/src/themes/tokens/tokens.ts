export const PALETTE_TOKENS = {
  navy: '#0b1d42',
  burgundy: '#42140b',
  raised: '#14264a',
  night: '#071329',
  ink: '#2b2f36',
  red: '#8c2b18',
  darkRed: '#8c2b18',
  rust: '#42140b',
  gold: '#c69b3c',
  darkGold: '#c69b3c',
  amber: '#f5d294',
  warm: '#6e4a22',
  mist: '#f7f3eb',
  pale: '#efe4d2',
  white: '#ffffff',
  slate: '#2b2f36',
  steel: '#b9ad9b',
  periwinkle: '#739ae7',
  darkSilver: '#d7dce7',
  line: '#e7dcc8',
  darkline: '#34415e',
  darkNavyBorder: '#3b4b6c',
} as const;

export type ThemeMode = 'light' | 'dark' | 'system';
export const THEME_STORAGE_KEY = 'cdwa-theme';
