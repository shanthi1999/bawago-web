import {
  customPaletteId,
  findPalette,
  selectAccent,
  selectPaletteName,
  useThemeStore,
  type ThemePalette,
} from '@/shared/theme';
import { paletteGradient } from '../lib/styles';

export const usePalette = () => {
  const paletteId = useThemeStore((state) => state.paletteId);
  const accent = useThemeStore(selectAccent);
  const name = useThemeStore(selectPaletteName);
  const setPalette = useThemeStore((state) => state.setPalette);
  const setCustomAccent = useThemeStore((state) => state.setCustomAccent);
  const isCustom = paletteId === customPaletteId;
  const preset: ThemePalette | undefined = findPalette(paletteId);

  return {
    paletteId,
    accent,
    name,
    isCustom,
    gradient: paletteGradient(accent, preset?.secondary ?? accent),
    setPalette,
    setCustomAccent,
  };
};
