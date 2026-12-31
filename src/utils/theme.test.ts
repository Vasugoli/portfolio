import { beforeEach, describe, expect, it, vi } from 'vitest';
import themeUtils from './theme';

describe('themeUtils', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('prefers saved theme over system preference', () => {
    localStorage.setItem('portfolio-theme', 'dark');
    expect(themeUtils.resolveInitialTheme()).toBe('dark');
  });

  it('falls back to system theme when storage is empty or invalid', () => {
    localStorage.setItem('portfolio-theme', 'invalid');
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation(() => ({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });

    expect(themeUtils.resolveInitialTheme()).toBe('dark');
  });

  it('persists theme to DOM and localStorage', () => {
    themeUtils.persistTheme('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
  });
});
