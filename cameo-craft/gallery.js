(() => {
  const find = selector => document.querySelector(selector);
  const shot = find('#shot');
  const viewer = find('#viewer');
  const buttons = Array.from(document.querySelectorAll('.tool'));
  const screens = [
    [shot.getAttribute('src'), shot.alt],
    ['assets/design.png', 'Six colourful stickers in the design workspace with a smiling daisy selected.'],
    ['assets/trace.png', 'Six red cut paths surround the stickers on the cutting mat. Cut padding is set to 3 mm.'],
    ['assets/lettering.png', 'The words Lunar Club follow a 120-degree arc above a crescent moon and stars.'],
    ['assets/colour.png', 'Red outlines mark just the four teal flowers on a sheet of sixteen vinyl shapes.']
  ];
  const slides = buttons.map((button, index) => ({
    image: screens[index][0], alt: screens[index][1],
    label: button.querySelector('.tool-title').textContent,
    text: button.querySelector('.tool-text').textContent
  }));
  for (const [i, button] of buttons.entries()) {
    button.addEventListener('click', () => show(i));
    button.setAttribute('aria-label', slides[i].label);
  }
  let active = 0;
  function show(index) {
    active = (index + slides.length) % slides.length;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === active)));
    const { image, label, alt, text } = slides[active];
    const position = (active + 1) + ' / ' + slides.length;
    for (const img of [shot, find('#large')]) {
      img.src = image;
      img.alt = alt;
    }
    find('#enlarge').href = find('.full').href = image;
    find('#enlarge').setAttribute('aria-label', 'Enlarge screenshot of ' + label.toLowerCase());
    const counter = document.createElement('span');
    counter.textContent = position;
    find('#slide-label').replaceChildren(counter, label);
    find('.tour-caption').textContent = text;
    find('#index').textContent = position;
    find('#title').textContent = label;
    find('#desc').textContent = text;
  }
  for (const button of document.querySelectorAll('[data-dir]')) {
    button.addEventListener('click', () => show(active + Number(button.dataset.dir)));
  }
  for (const region of [find('#tour'), viewer]) {
    region.addEventListener('keydown', event => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        show(active + (event.key === 'ArrowRight' ? 1 : -1));
        if (event.target.closest('.tool')) buttons[active].focus({ preventScroll: true });
      }
    });
  }
  for (const el of [shot, find('#large')]) {
    let start;
    el.addEventListener('touchstart', e => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    }, { passive: true });
    el.addEventListener('touchend', e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 44 && Math.abs(dx) > 1.75 * Math.abs(dy)) {
        if (e.cancelable) e.preventDefault();
        show(active + (dx < 0 ? 1 : -1));
      }
      start = null;
    }, { passive: false });
  }
  for (const link of document.querySelectorAll('[data-tour]')) {
    link.addEventListener('click', event => {
      if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  find('.close').addEventListener('click', () => viewer.close());
  find('.selectors').hidden = false;
  show(0);
  find('#tour .controls').hidden = false;
})();
