import { buildScale, hexToRgb, normalizeHex, readableOn } from './color';

describe('theme color engine', () => {
  it('normalizes short and long hex codes', () => {
    expect(normalizeHex('0738D9')).toBe('#0738d9');
    expect(normalizeHex('#abc')).toBe('#aabbcc');
    expect(normalizeHex('blue')).toBeNull();
  });

  it('keeps the base color at shade 500 and lightens the dark-mode text shades', () => {
    const light = buildScale('#0738d9', 'light');
    const dark = buildScale('#0738d9', 'dark');
    expect(light[500]).toEqual(hexToRgb('#0738d9'));
    expect(dark[500]).toEqual(hexToRgb('#0738d9'));
    expect(dark[700][2]).toBeGreaterThan(light[700][2]);
  });

  it('picks a readable foreground', () => {
    expect(readableOn('#ffffff')).toBe('#101828');
    expect(readableOn('#0738d9')).toBe('#ffffff');
  });
});
