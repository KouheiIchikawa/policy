(() => {
  'use strict';

  const form = document.getElementById('ride-checklist');
  const items = [...form.querySelectorAll('input[type="checkbox"]')];
  const progress = document.getElementById('check-progress');
  const label = document.getElementById('check-count');

  function update() {
    const checked = items.filter(item => item.checked).length;
    progress.value = checked;
    label.textContent = checked + ' / ' + items.length;
  }

  form.addEventListener('change', update);
  form.addEventListener('reset', () => requestAnimationFrame(update));
  update();
})();
