import { act, renderHook } from '@testing-library/react';
import { setSystemDark } from '@/test/utils';
import { useThemeStore } from './theme.store';
import { resolveMode, useColorMode, useThemeSync } from './useTheme';

describe('resolveMode', () => {
  it('resolves system mode from the OS preference', () => {
    expect(resolveMode('system', true)).toBe('dark');
    expect(resolveMode('system', false)).toBe('light');
    expect(resolveMode('dark', false)).toBe('dark');
  });
});

describe('useColorMode', () => {
  it('follows the OS when set to system', () => {
    useThemeStore.setState({ mode: 'system' });
    const { result } = renderHook(() => useColorMode());
    expect(result.current.resolved).toBe('light');

    act(() => setSystemDark(true));

    expect(result.current.resolved).toBe('dark');
  });

  it('toggles between light and dark', () => {
    const { result } = renderHook(() => useColorMode());

    act(() => result.current.toggle());
    expect(useThemeStore.getState().mode).toBe('dark');

    act(() => result.current.toggle());
    expect(useThemeStore.getState().mode).toBe('light');
  });
});

describe('useThemeSync', () => {
  it('applies the stored theme to the document', () => {
    renderHook(() => useThemeSync());
    expect(document.documentElement).not.toHaveClass('dark');

    act(() => useThemeStore.getState().setMode('dark'));

    expect(document.documentElement).toHaveClass('dark');
  });
});
