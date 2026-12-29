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

const sections = Array.from(document.querySelectorAll('main > section'));
const highlightSection = () => {
  const active = sections.find(section => {
    const position = section.getBoundingClientRect();
    return position.top <= innerHeight * .34 && position.bottom > innerHeight * .34;
  });
  menuLinks.forEach(link => {
    if (active && link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};
let frame;
window.addEventListener('scroll', () => {
  if (!frame) frame = requestAnimationFrame(() => {highlightSection(); frame = null;});
}, {passive:true});
highlightSection();

// Both selectors use native buttons and keep only the selected content visible.
function configureChoices(selector) {
  const buttons = [...document.querySelectorAll(selector + ' button')];
  const activate = selected => {
    buttons.forEach(button => {
      const active = selected === button;
      button.setAttribute('aria-pressed', String(active));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    });
  };
  buttons.forEach(button => button.addEventListener('click', () => activate(button)));
  return buttons;
}
configureChoices('.scenarios');
const readerButtons = configureChoices('.reader-switch');
const sample = document.querySelector('#sample');
function goToExercise() {
  readerButtons[1].click();
  sample.scrollTop = 0;
  readerButtons[1].focus({preventScroll:true});
}
sample.querySelector('[data-exercise]').addEventListener('click', goToExercise);
readerButtons.forEach(button => button.addEventListener('click', () => {
  sample.scrollTop = 0;
}));

document.querySelectorAll('[data-read]').forEach(btn => btn.addEventListener('click', () => {
  readerButtons[0].click();
  sample.showModal();
  sample.scrollTop = 0;
  film.pause();
}));
sample.addEventListener('click', ({target, clientX, clientY}) => {
  const box = sample.getBoundingClientRect();
  if (target === sample && (clientX < box.left || clientX > box.right || clientY < box.top || clientY > box.bottom)) sample.close();
});

const film = document.querySelector('#coach-film');
const playButton = document.querySelector('#play');
const chapterButtons = Array.from(document.querySelectorAll('.film-guide button[data-at]'));
const guide = document.querySelector('.film-guide');
film.controls = false;
playButton.hidden = false;
function playLesson(at) {
  film.controls = true;
  playButton.hidden = true;
  if (at !== undefined) film.currentTime = at;
  film.play().catch(() => { film.controls = true; });
  film.focus({preventScroll:true});
}
playButton.addEventListener('click', () => playLesson());
film.addEventListener('click', () => { if (!film.controls) playLesson(); });
film.addEventListener('play', () => {
  playButton.hidden = true;
  film.controls = true;
});
film.addEventListener('ended', () => {
  chapterButtons.forEach(button => button.removeAttribute('aria-current'));
});
chapterButtons.forEach(button => button.addEventListener('click', () => {
  const box = film.getBoundingClientRect();
  if (box.top < document.querySelector('header').offsetHeight || box.bottom > innerHeight) {
    film.scrollIntoView({behavior:'instant',block:'center'});
  }
  playLesson(Number(button.dataset.at));
}));
film.addEventListener('timeupdate', () => {
  if (!guide.open || film.ended) return;
  const current = chapterButtons.filter(button => Number(button.dataset.at) <= film.currentTime + .004).pop();
  chapterButtons.forEach(button => {
    if (button === current) button.setAttribute('aria-current','time');
    else button.removeAttribute('aria-current');
  });
});
document.addEventListener('visibilitychange', () => { if(document.hidden) film.pause(); });
if ('IntersectionObserver' in window) {
  new IntersectionObserver(entries => { if (!entries[0].isIntersecting) film.pause(); }).observe(film);
}
document.querySelector('#year').textContent = new Date().getFullYear();
