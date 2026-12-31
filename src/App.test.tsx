import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

function mockMatchMedia(reducedMotion = true, prefersDark = false) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches:
        query === '(prefers-reduced-motion: reduce)'
          ? reducedMotion
          : query === '(prefers-color-scheme: dark)'
            ? prefersDark
            : false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  });
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    mockMatchMedia(true, false);
    Object.defineProperty(window, 'scrollTo', {
      writable: true,
      value: vi.fn(),
    });
  });

  it('renders immediately without intro when reduced motion is enabled', () => {
    render(<App />);
    expect(screen.queryByRole('dialog', { name: /introduction/i })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'VASU.GOLI' })).toBeInTheDocument();
    expect(screen.getByText('(03)')).toBeInTheDocument();
  });

  it('shows intro once per session and allows skipping it', () => {
    mockMatchMedia(false, false);
    render(<App />);

    expect(screen.getByRole('dialog', { name: /introduction/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /skip intro/i }));

    expect(screen.queryByRole('dialog', { name: /introduction/i })).not.toBeInTheDocument();
    expect(sessionStorage.getItem('portfolio-intro-seen')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: /replay intro/i }));
    expect(screen.getByRole('dialog', { name: /introduction/i })).toBeInTheDocument();
  });

  it('allows only one project panel open at a time', () => {
    render(<App />);

    const studyHubBtn = screen.getByRole('button', { name: /StudyHub/i });
    const campusFindsBtn = screen.getByRole('button', { name: /CampusFinds/i });

    fireEvent.click(studyHubBtn);
    expect(studyHubBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: /StudyHub details/i })).toBeInTheDocument();

    fireEvent.click(campusFindsBtn);
    expect(studyHubBtn).toHaveAttribute('aria-expanded', 'false');
    expect(campusFindsBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: /CampusFinds details/i })).toBeInTheDocument();
  });

  it('toggles education disclosure details', () => {
    render(<App />);

    const eduBtn = screen.getByRole('button', { name: /SRKR Engineering College/i });
    expect(eduBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(eduBtn);
    expect(eduBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('CGPA 7.6/10')).toBeInTheDocument();
  });

  it('toggles theme and persists selection', () => {
    render(<App />);

    const toggle = screen.getByRole('button', { name: /switch to dark theme/i });
    fireEvent.click(toggle);

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('portfolio-theme')).toBe('dark');
  });

  it('highlights matching projects when a technology is active', () => {
    render(<App />);

    const expressBtn = screen.getByRole('button', { name: 'Express' });
    fireEvent.mouseEnter(expressBtn);

    const studyHubItem = screen.getByRole('button', { name: /StudyHub/i }).closest('li');
    const classTrackItem = screen.getByRole('button', { name: /ClassTrack/i }).closest('li');

    expect(studyHubItem).toHaveClass('project-item--highlighted');
    expect(classTrackItem).toHaveClass('project-item--dimmed');
  });

  it('copies email address and shows Copied! feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /copy email address/i }));

    await waitFor(() => {
      expect(screen.getByText('Copied!')).toBeInTheDocument();
    });
    expect(writeText).toHaveBeenCalledWith('vasugoli205@gmail.com');
  });
});
