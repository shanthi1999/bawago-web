import type { PreferencesMessages } from './types';

export const en: PreferencesMessages = {
  palette: {
    trigger: 'Brand theme palette',
    title: 'Brand theme palette',
    custom: 'Custom',
    hint: 'Click any preset to transform the UI accent colors dynamically:',
    studio: 'Custom Color Studio…',
  },
  studio: {
    title: 'Custom Color Studio',
    subtitle: 'Preview and fine-tune the accent that powers every BawaGo screen.',
    preview: 'Live preview',
    primary: 'Primary Action Button',
    pill: 'Accent Pill Badge',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    scale: 'Generated accent scale',
    customLabel: 'Pick any color',
    hexLabel: 'Hex code',
    invalidHex: 'Use a valid hex code, e.g. #0738D9',
    apply: 'Apply',
    presetsTitle: 'Curated theme color presets & codes',
    presetsCount: (count) => `${count} hand-picked palettes`,
    selected: 'Selected',
    done: 'Done',
    close: 'Close color studio',
  },
  mode: {
    label: 'Appearance',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    options: { light: 'Light', dark: 'Dark', system: 'Auto' },
  },
  language: {
    trigger: (name) => `Language: ${name}`,
    title: 'Select Language',
    close: 'Close language menu',
    footer: 'English & Bahasa Indonesia',
    regions: { en: 'English • Global / UK', id: 'Indonesian • Indonesia' },
  },
};
