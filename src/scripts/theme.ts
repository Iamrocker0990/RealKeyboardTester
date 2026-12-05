/**
 * Theme management: light/dark mode + color palettes
 */

type Theme = 'dark' | 'light';

const PALETTES = ['default', 'cyber-volt', 'amber-carbon', 'midnight-synth'] as const;
type Palette = (typeof PALETTES)[number];

const PALETTE_META: Record<Palette, { label: string; swatch: string }> = {
  default: { label: 'Default', swatch: 'var(--accent)' },
  'cyber-volt': { label: 'Cyber Volt', swatch: '#22c55e' },
  'amber-carbon': { label: 'Amber Carbon', swatch: '#f97316' },
  'midnight-synth': { label: 'Midnight Synth', swatch: '#38bdf8' },
};

const isPalette = (value: string | null | undefined): value is Palette =>
  !!value && (PALETTES as readonly string[]).includes(value);

/** Keep the browser chrome color in sync with the active background. */
function syncThemeColorMeta(): void {
  const meta = document.getElementById('theme-color') as HTMLMetaElement | null;
  if (!meta) return;
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  if (bg) meta.setAttribute('content', bg);
}

/** Sync the header/drawer light-dark toggle with the current mode. */
function syncThemeToggle(theme: Theme): void {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;
  const isDark = theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  const icon = themeToggle.querySelector('.theme-icon');
  const label = themeToggle.querySelector('.theme-label');
  if (icon) icon.textContent = isDark ? '☀' : '☾';
  if (label) label.textContent = isDark ? 'Light mode' : 'Dark mode';
}

function updatePaletteButton(palette: Palette): void {
  const button = document.getElementById('palette-toggle');
  if (!button) return;
  const meta = PALETTE_META[palette];
  button.style.setProperty('--palette-swatch', meta.swatch);
  button.setAttribute('aria-label', `Color palette: ${meta.label}. Click to switch palette.`);
  button.setAttribute('title', `Palette: ${meta.label}`);
  const label = button.querySelector('.palette-label');
  if (label) label.textContent = meta.label;
}

/**
 * Apply a color palette. Palettes are dark-only, so selecting one also
 * forces dark mode; picking "default" hands control back to the
 * light/dark toggle.
 */
export function applyPalette(palette: Palette, persist = true): void {
  const root = document.documentElement;
  if (palette === 'default') {
    delete root.dataset.palette;
  } else {
    root.dataset.palette = palette;
    root.dataset.theme = 'dark';
  }
  if (persist) localStorage.setItem('rkt-palette', palette);
  syncThemeToggle(root.dataset.theme as Theme);
  syncThemeColorMeta();
  updatePaletteButton(palette);
}

export function initTheme(): void {
  const themeToggle = document.getElementById('theme-toggle');
  const paletteToggle = document.getElementById('palette-toggle');
  const savedTheme = localStorage.getItem('rkt-theme') as Theme | null;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const setTheme = (theme: Theme) => {
    document.documentElement.dataset.theme = theme;
    syncThemeToggle(theme);
    syncThemeColorMeta();
  };

  const initialTheme = (savedTheme || (prefersDark ? 'dark' : 'light')) as Theme;
  setTheme(initialTheme);

  // Restore the saved palette (may override the mode: palettes are dark-only).
  const savedPalette = localStorage.getItem('rkt-palette');
  applyPalette(isPalette(savedPalette) ? savedPalette : 'default', false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.dataset.theme as Theme;
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      // Palettes are dark-only: leaving dark mode drops back to the default palette.
      if (document.documentElement.dataset.palette) {
        applyPalette('default', true);
      }
      localStorage.setItem('rkt-theme', nextTheme);
      setTheme(nextTheme);
    });
  }

  if (paletteToggle) {
    paletteToggle.addEventListener('click', () => {
      const current = document.documentElement.dataset.palette;
      const index = isPalette(current) ? PALETTES.indexOf(current) : 0;
      const next = PALETTES[(index + 1) % PALETTES.length];
      applyPalette(next);
    });
  }
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('rkt-theme', theme);
}
