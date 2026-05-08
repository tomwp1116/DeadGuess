import { useCallback, useEffect, useState } from 'react';

type ResolvedTheme = 'light' | 'dark';
const STORAGE_KEY = 'deadguess-theme';

const getSystemTheme = (): ResolvedTheme =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const getInitialTheme = (): ResolvedTheme => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // localStorage may be unavailable
  }
  return getSystemTheme();
};

const applyTheme = (theme: ResolvedTheme) => {
  document.documentElement.classList.toggle('light', theme === 'light');
};

export const useTheme = () => {
  const [theme, setThemeState] = useState<ResolvedTheme>(getInitialTheme);
  const [hasOverride, setHasOverride] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === 'light' || stored === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // While the user hasn't picked a theme, follow the OS.
  useEffect(() => {
    if (hasOverride) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => setThemeState(getSystemTheme());
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [hasOverride]);

  const setTheme = useCallback((next: ResolvedTheme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
    setHasOverride(true);
    setThemeState(next);
  }, []);

  const toggle = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  return { theme, setTheme, toggle };
};
