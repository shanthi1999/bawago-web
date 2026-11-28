import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { MotionGlobalConfig } from 'framer-motion';
import { installBrowserMocks, resetBrowserMocks } from '@/test/mocks/browser';
import { resetStores } from '@/test/utils/stores';

MotionGlobalConfig.skipAnimations = true;

installBrowserMocks();

afterEach(() => {
  cleanup();
  resetStores();
  resetBrowserMocks();
  localStorage.clear();
  document.documentElement.className = '';
  document.documentElement.removeAttribute('style');
  document.documentElement.lang = 'en';
  document.body.removeAttribute('style');
});
