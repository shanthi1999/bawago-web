type MediaListener = (event: MediaQueryListEvent) => void;

const mediaListeners = new Set<MediaListener>();
let systemDark = false;

class IntersectionObserverMock {
  readonly root = null;
  readonly rootMargin = '';
  readonly thresholds = [];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

const createMediaQueryList = (query: string): MediaQueryList =>
  ({
    media: query,
    get matches() {
      return query.includes('dark') && systemDark;
    },
    onchange: null,
    addEventListener: (_: string, listener: MediaListener) => mediaListeners.add(listener),
    removeEventListener: (_: string, listener: MediaListener) => mediaListeners.delete(listener),
    addListener: (listener: MediaListener) => mediaListeners.add(listener),
    removeListener: (listener: MediaListener) => mediaListeners.delete(listener),
    dispatchEvent: () => false,
  }) as unknown as MediaQueryList;

export const setSystemDark = (value: boolean) => {
  systemDark = value;
  mediaListeners.forEach((listener) => listener({ matches: value } as MediaQueryListEvent));
};

export const installBrowserMocks = () => {
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value: IntersectionObserverMock,
  });
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: createMediaQueryList,
  });
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
};

export const resetBrowserMocks = () => {
  systemDark = false;
  mediaListeners.clear();
};
