(() => {
  'use strict';

  const cover = document.querySelector('[data-cover]');
  const slides = [...cover.querySelectorAll('[data-cover-slide]')];
  const choices = [...cover.querySelectorAll('[data-cover-choice]')];
  const controls = cover.querySelector('[data-cover-controls]');
  const toggle = cover.querySelector('[data-cover-toggle]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const japanese = document.documentElement.lang === 'ja';
  let current = 0;
  let playing = !motion.matches;
  let timer;

  function show(index) {
    current = index;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)));
  }

  function updatePlayback() {
    clearInterval(timer);
    toggle.textContent = playing
      ? (japanese ? '切り替えを停止' : 'Pause rotation')
      : (japanese ? '自動切り替え' : 'Play rotation');
    if (playing && !document.hidden) {
      timer = setInterval(() => show((current + 1) % slides.length), 6500);
    }
  }

  choices.forEach((button, index) => button.addEventListener('click', () => {
    playing = false;
    show(index);
    updatePlayback();
  }));
  toggle.addEventListener('click', () => {
    playing = !playing;
    updatePlayback();
  });
  document.addEventListener('visibilitychange', updatePlayback);
  motion.addEventListener('change', () => {
    if (motion.matches) {
      playing = false;
      updatePlayback();
    }
  });
  controls.hidden = false;
  updatePlayback();
})();
