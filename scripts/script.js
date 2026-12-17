(() => {
  const root = document.documentElement;
  const buttons = [...document.querySelectorAll('[data-theme]')];
  const storageKey = 'focus-page-theme';
  const allowed = new Set(['light', 'dark', 'auto']);

  function applyTheme(theme) {
    const safeTheme = allowed.has(theme) ? theme : 'auto';
    root.classList.remove('theme-light', 'theme-dark');
    if (safeTheme !== 'auto') root.classList.add(`theme-${safeTheme}`);
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.theme === safeTheme));
    });
    try { localStorage.setItem(storageKey, safeTheme); } catch (_) { /* storage may be disabled */ }
  }

  let saved = 'auto';
  try {
    const value = localStorage.getItem(storageKey);
    if (value && allowed.has(value)) saved = value;
  } catch (_) { /* use the system preference */ }

  applyTheme(saved);
  buttons.forEach((button) => {
    button.addEventListener('click', () => applyTheme(button.dataset.theme));
  });
})();