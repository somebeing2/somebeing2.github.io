/* Theme toggle (Light / Dark mode) and mobile navigation drawer. */
(() => {
  const nav = document.getElementById('nav');
  const menu = document.getElementById('menuToggle');
  if (nav && menu) {
    menu.onclick = () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? 'Close' : 'Menu';
    };
    nav.querySelectorAll('a').forEach((a) => {
      a.onclick = () => {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        menu.textContent = 'Menu';
      };
    });
  }

  const theme = document.getElementById('themeToggle');
  if (theme) {
    const syncLabel = (isDark) => {
      const icon = theme.querySelector('.theme-icon');
      const label = theme.querySelector('.theme-label');
      if (icon) icon.textContent = isDark ? '☀' : '☾';
      if (label) label.textContent = isDark ? 'Light' : 'Dark';
      theme.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.content = isDark ? '#0b0e11' : '#eae3d7';
    };

    // Default to dark; honor saved preference if present
    const saved = localStorage.getItem('theme');
    const isDark = saved ? saved === 'night' : true;
    document.documentElement.classList.toggle('night', isDark);
    document.documentElement.classList.toggle('day', !isDark);
    syncLabel(isDark);

    theme.onclick = () => {
      const nowDark = !document.documentElement.classList.contains('night');
      document.documentElement.classList.toggle('night', nowDark);
      document.documentElement.classList.toggle('day', !nowDark);
      localStorage.setItem('theme', nowDark ? 'night' : 'day');
      syncLabel(nowDark);
    };
  }

  const skip = document.querySelector('.skip-link');
  if (skip) {
    skip.onclick = () => document.getElementById('main-content')?.focus();
  }
})();
