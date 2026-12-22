/**
 * Theme management: light/dark mode.
 *
 * Dark mode uses the "midnight-synth" palette (the site's signature look).
 * Light mode drops the palette and falls back to the default light tokens.
 * The preference is persisted in localStorage under `rkt-theme`.
 */

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'rkt-theme';
const DARK_PALETTE = 'midnight-synth';

/** Keep the browser chrome color in sync with the active background. */
function syncThemeColorMeta(): void {
  const meta = document.getElementById('theme-color') as HTMLMetaElement | null;
  if (!meta) return;
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  if (bg) meta.setAttribute('content', bg);
}

/** Sync every header/drawer light-dark toggle with the current mode. */
function syncThemeToggles(theme: Theme): void {
  const isDark = theme === 'dark';
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((toggle) => {
    toggle.setAttribute('aria-pressed', String(isDark));
  });
}

export function applyTheme(theme: Theme, persist = true): void {
  const root = document.documentElement;
  root.dataset.theme = theme;
  if (theme === 'dark') {
    root.dataset.palette = DARK_PALETTE;
  } else {
    delete root.dataset.palette;
  }
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage may be unavailable (private mode); keep the in-memory theme.
    }
  }
  syncThemeToggles(theme);
  syncThemeColorMeta();
}

export function initTheme(): void {
  let savedTheme: string | null = null;
  try {
    savedTheme = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }

  const initialTheme: Theme = savedTheme === 'light' ? 'light' : 'dark';
  applyTheme(initialTheme, false);

  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  });
}

export function setTheme(theme: Theme): void {
  applyTheme(theme);
}
