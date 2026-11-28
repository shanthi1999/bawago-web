export type Rgb = readonly [number, number, number];

export const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

export type Shade = (typeof shades)[number];

export type ColorScale = Record<Shade, Rgb>;

export type ResolvedMode = 'light' | 'dark';

const white: Rgb = [255, 255, 255];
const black: Rgb = [0, 0, 0];
const darkSurface: Rgb = [18, 23, 38];

export const isHexColor = (value: string) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value);

export const normalizeHex = (value: string) => {
  const raw = value.trim().replace(/^#?/, '#').toLowerCase();
  if (!isHexColor(raw)) return null;
  if (raw.length === 7) return raw;
  return `#${raw
    .slice(1)
    .split('')
    .map((char) => char + char)
    .join('')}`;
};

export const hexToRgb = (hex: string): Rgb => {
  const value = Number.parseInt((normalizeHex(hex) ?? '#000000').slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};

const mix = (from: Rgb, to: Rgb, weight: number): Rgb => [
  Math.round(from[0] + (to[0] - from[0]) * weight),
  Math.round(from[1] + (to[1] - from[1]) * weight),
  Math.round(from[2] + (to[2] - from[2]) * weight),
];

const lightRecipe: Record<Shade, (base: Rgb) => Rgb> = {
  50: (base) => mix(white, base, 0.07),
  100: (base) => mix(white, base, 0.15),
  200: (base) => mix(white, base, 0.3),
  300: (base) => mix(white, base, 0.52),
  400: (base) => mix(white, base, 0.76),
  500: (base) => base,
  600: (base) => mix(base, black, 0.1),
  700: (base) => mix(base, black, 0.26),
  800: (base) => mix(base, black, 0.4),
  900: (base) => mix(base, black, 0.52),
  950: (base) => mix(base, black, 0.72),
};

const darkRecipe: Record<Shade, (base: Rgb) => Rgb> = {
  50: (base) => mix(darkSurface, base, 0.14),
  100: (base) => mix(darkSurface, base, 0.22),
  200: (base) => mix(darkSurface, base, 0.36),
  300: (base) => mix(base, white, 0.34),
  400: (base) => mix(base, white, 0.16),
  500: (base) => base,
  600: (base) => mix(base, white, 0.22),
  700: (base) => mix(base, white, 0.38),
  800: (base) => mix(base, white, 0.52),
  900: (base) => mix(base, white, 0.66),
  950: (base) => mix(base, white, 0.8),
};

export const buildScale = (hex: string, mode: ResolvedMode): ColorScale => {
  const base = hexToRgb(hex);
  const recipe = mode === 'dark' ? darkRecipe : lightRecipe;
  return Object.fromEntries(shades.map((shade) => [shade, recipe[shade](base)])) as ColorScale;
};

const channel = (value: number) => {
  const normalized = value / 255;
  return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
};

export const luminance = ([r, g, b]: Rgb) =>
  0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);

export const readableOn = (hex: string) =>
  luminance(hexToRgb(hex)) > 0.45 ? '#101828' : '#ffffff';
