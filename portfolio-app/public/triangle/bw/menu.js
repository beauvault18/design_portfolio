const menu = document.querySelector('#menu');
const toggle = document.querySelector('.menu-toggle');
const menuLinks = Array.from(menu.querySelectorAll('a'));

function setMenu(visible) {
  menu.classList.toggle('open', visible);
  toggle.setAttribute('aria-expanded', String(visible));
  toggle.setAttribute('aria-label', visible ? 'Close menu' : 'Open menu');
}
toggle.addEventListener('click', () => {
  const open = !menu.classList.contains('open');
  setMenu(open);
  if(open) menuLinks[0].focus({preventScroll:true});
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.mast')) setMenu(false);
});
window.matchMedia('(max-width:60em)').addEventListener('change', () => setMenu(false));

document.querySelector('#year').textContent = new Date().getFullYear();
