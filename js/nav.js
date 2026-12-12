'use strict';
// Mobile menu toggle with keyboard support and aria-expanded state.
(() => {
  const button = document.querySelector('.menu-button');
  const open = document.querySelector('.open-menu');
  const close = document.querySelector('.close-menu');
  const items = document.querySelectorAll('.menu-item');
  if (!button || !open || !close) return;

  button.setAttribute('role', 'button');
  button.setAttribute('tabindex', '0');
  button.setAttribute('aria-label', 'Main menu');

  const setMenu = (isOpen) => {
    open.style.display = isOpen ? 'none' : 'block';
    close.style.display = isOpen ? 'block' : 'none';
    button.setAttribute('aria-expanded', String(isOpen));
    items.forEach((item) => item.classList.toggle('dropdown', isOpen));
  };

  setMenu(false);
  button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
  button.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); button.click(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(max-width: 1064px)').addEventListener('change', () => setMenu(false));
})();
