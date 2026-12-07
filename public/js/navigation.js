document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');

  if (!menuToggle || !siteNav) return;

  function closeMenu() {
    siteNav.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  menuToggle.addEventListener('click', () => {
    const opening = siteNav.hidden;

    siteNav.hidden = !opening;
    menuToggle.setAttribute('aria-expanded', String(opening));
    menuToggle.setAttribute(
      'aria-label',
      opening ? 'Close navigation menu' : 'Open navigation menu'
    );
  });

  document.addEventListener('click', (event) => {
    if (!siteNav.hidden && !event.target.closest('.topbar')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !siteNav.hidden) {
      closeMenu();
      menuToggle.focus();
    }
  });
});