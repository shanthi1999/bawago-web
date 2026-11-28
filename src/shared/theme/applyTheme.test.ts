import { DARK_THEME_COLOR, THEME_TRANSITION_MS } from '@/shared/constants';
import { setSystemDark } from '@/test/utils';
import { applyTheme, prefersDark } from './applyTheme';

const root = document.documentElement;

describe('applyTheme', () => {
  let meta: HTMLMetaElement;

  beforeEach(() => {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  });

  afterEach(() => {
    meta.remove();
  });

  it('applies the light theme with accent CSS variables', () => {
    applyTheme('#ff6a13', 'light');

    expect(root).not.toHaveClass('dark');
    expect(root.style.colorScheme).toBe('light');
    expect(root.style.getPropertyValue('--accent-500')).toBe('255 106 19');
    expect(meta.content).toBe('#ff6a13');
  });

  it('applies the dark theme and dark browser chrome color', () => {
    applyTheme('#ff6a13', 'dark');

    expect(root).toHaveClass('dark');
    expect(root.style.colorScheme).toBe('dark');
    expect(meta.content).toBe(DARK_THEME_COLOR);
  });

  it('adds a temporary transition class when animating', () => {
    vi.useFakeTimers();
    applyTheme('#0738d9', 'light', true);
    expect(root).toHaveClass('theme-transition');

    vi.advanceTimersByTime(THEME_TRANSITION_MS);
    expect(root).not.toHaveClass('theme-transition');
    vi.useRealTimers();
  });
});

describe('prefersDark', () => {
  it('reads the system color scheme', () => {
    expect(prefersDark()).toBe(false);
    setSystemDark(true);
    expect(prefersDark()).toBe(true);
  });
});
