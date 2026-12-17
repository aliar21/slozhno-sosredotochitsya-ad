(() => {
  const themeButtons = [...document.querySelectorAll('.header__theme-menu-button')];
  const storageKey = 'focus-page-theme';
  const availableThemes = new Set(['light', 'dark', 'auto']);

  function setTheme(theme) {
    const selectedTheme = availableThemes.has(theme) ? theme : 'auto';

    document.documentElement.classList.remove('theme-light', 'theme-dark');

    if (selectedTheme !== 'auto') {
      document.documentElement.classList.add(`theme-${selectedTheme}`);
    }

    localStorage.setItem(storageKey, selectedTheme);
    setActiveButton(selectedTheme);
  }

  function setActiveButton(theme) {
    themeButtons.forEach((button) => {
      const isActive = button.dataset.theme === theme;
      button.classList.toggle('header__theme-menu-button_active', isActive);
      button.disabled = isActive;
      button.setAttribute('aria-pressed', String(isActive));
    });
  }

  let savedTheme = 'auto';

  try {
    const storedTheme = localStorage.getItem(storageKey);

    if (storedTheme && availableThemes.has(storedTheme)) {
      savedTheme = storedTheme;
    }
  } catch (error) {
    savedTheme = 'auto';
  }

  setTheme(savedTheme);

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      setTheme(button.dataset.theme);
    });
  });
})();