/**
 * Theme management.
 *
 * The site is locked to the "midnight-synth" color palette (dark-only).
 * The header no longer has theme/palette toggles, so this module only
 * applies the fixed palette on load and keeps the browser chrome color
 * in sync.
 */

const ACTIVE_PALETTE = 'midnight-synth';

/** Keep the browser chrome color in sync with the active background. */
function syncThemeColorMeta(): void {
  const meta = document.getElementById('theme-color') as HTMLMetaElement | null;
  if (!meta) return;
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  if (bg) meta.setAttribute('content', bg);
}

export function initTheme(): void {
  const root = document.documentElement;
  // Palettes are dark-only, so the fixed palette forces dark mode.
  root.dataset.theme = 'dark';
  root.dataset.palette = ACTIVE_PALETTE;
  syncThemeColorMeta();
}
