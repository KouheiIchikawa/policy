(() => {
  'use strict';

  const slides = [...document.querySelectorAll('[data-cover-slide]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let timer;

  function updatePlayback() {
    clearInterval(timer);
    if (motion.matches || document.hidden) return;

    timer = setInterval(() => {
      slides[active].hidden = true;
      active = (active + 1) % slides.length;
      slides[active].hidden = false;
    }, 6500);
  }

  document.addEventListener('visibilitychange', updatePlayback);
  motion.addEventListener('change', updatePlayback);
  updatePlayback();
})();
