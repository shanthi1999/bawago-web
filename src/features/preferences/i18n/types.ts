import type { ColorMode } from '@/shared/theme';

export interface PreferencesMessages {
  palette: {
    trigger: string;
    title: string;
    custom: string;
    hint: string;
    studio: string;
  };
  studio: {
    title: string;
    subtitle: string;
    preview: string;
    primary: string;
    pill: string;
    lightMode: string;
    darkMode: string;
    scale: string;
    customLabel: string;
    hexLabel: string;
    invalidHex: string;
    apply: string;
    presetsTitle: string;
    presetsCount: (count: number) => string;
    selected: string;
    done: string;
    close: string;
  };
  mode: {
    label: string;
    toDark: string;
    toLight: string;
    options: Record<ColorMode, string>;
  };
  language: {
    trigger: (name: string) => string;
    title: string;
    close: string;
    footer: string;
    regions: Record<'en' | 'id', string>;
  };
}
