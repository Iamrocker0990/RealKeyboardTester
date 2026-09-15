/**
 * Theme management
 */

type Theme = 'dark' | 'light';

export function initTheme(): void {
  const themeToggle = document.getElementById('theme-toggle') as HTMLInputElement | null;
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
      themeToggle.checked = isDark;
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  };

  const initialTheme = (savedTheme || (prefersDark ? 'dark' : 'light')) as Theme;
  setTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('change', () => {
      const nextTheme: Theme = themeToggle.checked ? 'dark' : 'light';
      localStorage.setItem('rkt-theme', nextTheme);
      setTheme(nextTheme);
    });
  }
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('rkt-theme', theme);
}
