export type ColorTokens = {
  bg: string;
  fg: string;
  muted: string;
  brand: string;
  danger: string;
};

export type RadiusTokens = {
  sm: number;
  md: number;
  lg: number;
  pill: number;
};

export type SpaceTokens = {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
};

export type FontSizeTokens = {
  sm: number;
  md: number;
  lg: number;
  xl: number;
};

export type PM0Tokens = {
  colors: ColorTokens;
  radii: RadiusTokens;
  space: SpaceTokens;
  fontSizes: FontSizeTokens;
};

export const light: PM0Tokens = {
  colors: {
    bg: '#FFFFFF',
    fg: '#111827',
    muted: '#6B7280',
    brand: '#2563EB',
    danger: '#DC2626',
  },
  radii: { sm: 4, md: 8, lg: 12, pill: 9999 },
  space: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 },
  fontSizes: { sm: 12, md: 14, lg: 16, xl: 20 },
};

export const dark: PM0Tokens = {
  colors: {
    bg: '#0B0F13',
    fg: '#F3F4F6',
    muted: '#9CA3AF',
    brand: '#3B82F6',
    danger: '#F87171',
  },
  radii: { sm: 4, md: 8, lg: 12, pill: 9999 },
  space: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 },
  fontSizes: { sm: 12, md: 14, lg: 16, xl: 20 },
};

export type ThemeName = 'light' | 'dark';

export function themeVars(theme: PM0Tokens) {
  return {
    '--color-bg': theme.colors.bg,
    '--color-fg': theme.colors.fg,
    '--color-muted': theme.colors.muted,
    '--color-brand': theme.colors.brand,
    '--color-danger': theme.colors.danger,
  } as const;
}

// Helper to produce CSS for web
export function cssForTheme(theme: PM0Tokens) {
  const vars = themeVars(theme);
  const lines = Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return `:root {\n${lines}\n}`;
}

export const tokens = { light, dark };

