export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'portfolio-theme';

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

function getSystemTheme(): Theme {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function resolveInitialTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isTheme(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing or restricted contexts.
  }
  return getSystemTheme();
}

function persistTheme(theme: Theme): void {
  if (typeof window === 'undefined') {
    return;
  }
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage access errors.
  }
}

export const themeUtils = {
  getSystemTheme,
  resolveInitialTheme,
  persistTheme,
};

export default themeUtils;
