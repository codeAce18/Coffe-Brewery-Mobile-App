export const COLORS = {
  primary: '#D17842',
  primaryLight: 'rgba(209, 120, 66, 0.2)',
  danger: '#DC3535',
  background: '#0C0F14',
  card: '#252A32',
  cardAlt: '#1E2328',
  gray: '#52555A',
  lightGray: '#AEAEAE',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(12, 15, 20, 0.7)',
  overlayLight: 'rgba(12, 15, 20, 0.4)',
} as const;

export type ColorKeys = keyof typeof COLORS;