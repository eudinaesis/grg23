(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const controls = document.querySelector('.deck-controls');
  const prev = document.querySelector('#prev');
  const next = document.querySelector('#next');
  const progress = document.querySelector('#progress');
  let current = 0;
  function show() {
    const index = slides.findIndex(slide => '#' + slide.id === location.hash);
    current = index < 0 ? 0 : index;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    progress.textContent = `${current + 1} / ${slides.length}`;
  }
  function move(delta) {
    const index = Math.max(0, Math.min(slides.length - 1, current + delta));
    if (index !== current) location.hash = slides[index].id;
  }
  controls.hidden = false;
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  addEventListener('hashchange', show);
  addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName) || event.target.isContentEditable) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  show();
})();
