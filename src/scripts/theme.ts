/**
 * Theme management
 */

type Theme = 'dark' | 'light';

export function initTheme(): void {
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('rkt-theme') as Theme | null;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const setTheme = (theme: Theme) => {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === 'dark';
    const themeColorMeta = document.getElementById('theme-color') as HTMLMetaElement;
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isDark ? '#0b1120' : '#fafafa');
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      const icon = themeToggle.querySelector('.theme-icon');
      const label = themeToggle.querySelector('.theme-label');
      if (icon) icon.textContent = isDark ? '☀' : '☾';
      if (label) label.textContent = isDark ? 'Light mode' : 'Dark mode';
    }
  };

  const initialTheme = (savedTheme || (prefersDark ? 'dark' : 'light')) as Theme;
  setTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.dataset.theme as Theme;
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('rkt-theme', nextTheme);
      setTheme(nextTheme);
    });
  }
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('rkt-theme', theme);
}
