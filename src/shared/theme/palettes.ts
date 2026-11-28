export interface ThemePalette {
  id: string;
  name: string;
  description: string;
  accent: string;
  secondary: string;
}

export const palettes: ThemePalette[] = [
  {
    id: 'sunrise',
    name: 'BawaGo Sunrise',
    description: 'Signature BawaGo Orange & Golden Hour',
    accent: '#ff6a13',
    secondary: '#ffb547',
  },
  {
    id: 'signature',
    name: 'BawaGo Signature',
    description: 'Official BawaGo Royal Blue & Turquoise',
    accent: '#0738d9',
    secondary: '#14c8c8',
  },
  {
    id: 'emerald',
    name: 'Emerald Green',
    description: 'Fresh Emerald & Mint',
    accent: '#10b981',
    secondary: '#6ee7b7',
  },
  {
    id: 'violet',
    name: 'Royal Violet',
    description: 'Royal Violet & Orchid Pink',
    accent: '#8b5cf6',
    secondary: '#ec4899',
  },
  {
    id: 'amber',
    name: 'Sunset Amber',
    description: 'Sunset Amber & Coral',
    accent: '#f59e0b',
    secondary: '#f43f5e',
  },
  {
    id: 'crimson',
    name: 'Crimson Rose',
    description: 'Crimson Red & Rose Blush',
    accent: '#e11d48',
    secondary: '#fb7185',
  },
  {
    id: 'ocean',
    name: 'Ocean Blue',
    description: 'Deep Ocean & Sky Cyan',
    accent: '#0284c7',
    secondary: '#22d3ee',
  },
  {
    id: 'teal',
    name: 'Tropical Teal',
    description: 'Tropical Teal & Lime Leaf',
    accent: '#0d9488',
    secondary: '#a3e635',
  },
];

export const defaultPalette = palettes[0] as ThemePalette;

export const findPalette = (id: string) => palettes.find((palette) => palette.id === id);
