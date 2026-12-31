(() => {
  try {
    const saved = localStorage.getItem('rkt-theme');
    const theme = saved === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    if (theme === 'dark') document.documentElement.dataset.palette = 'midnight-synth';
  } catch {
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.dataset.palette = 'midnight-synth';
  }
})();
