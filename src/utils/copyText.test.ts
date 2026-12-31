import { beforeEach, describe, expect, it, vi } from 'vitest';
import copyText from './copyText';

describe('copyText', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('returns false for empty strings', async () => {
    expect(await copyText('')).toBe(false);
  });

  it('uses navigator.clipboard.writeText when available', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    expect(await copyText('vasugoli205@gmail.com')).toBe(true);
    expect(writeText).toHaveBeenCalledWith('vasugoli205@gmail.com');
  });

  it('returns false when clipboard fails and fallback fails', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    Object.defineProperty(document, 'execCommand', {
      configurable: true,
      value: vi.fn().mockReturnValue(false),
    });

    expect(await copyText('vasugoli205@gmail.com')).toBe(false);
  });
});
