(() => {
  const find = selector => document.querySelector(selector);
  const shot = find('#shot');
  const viewer = find('#viewer');
  const slides = [
    {
      image: shot.getAttribute('src'), label: 'Sticker layout', alt: shot.alt,
      text: 'Place each picture on the page. Select a sticker to move or resize it before printing.'
    },
    {
      image: 'assets/trace.png', label: 'Cut preview',
      alt: 'Six red cut paths surround the stickers on the cutting mat. Cut padding is set to 3 mm.',
      text: 'Trace the outside of each sticker. Here, a 3 mm border leaves a little white space around the artwork.'
    },
    {
      image: 'assets/lettering.png', label: 'Curved text',
      alt: 'The words Lunar Club follow a 120-degree arc above a crescent moon and stars.',
      text: 'Curve text around a design and keep the words, typeface and letter spacing editable.'
    },
    {
      image: 'assets/colour.png', label: 'Cut by colour',
      alt: 'Red outlines mark just the four teal flowers on a sheet of sixteen vinyl shapes.',
      text: 'Cut one vinyl colour at a time. The red paths show which flowers the blade will cut on this pass.'
    }
  ];
  let active = 0;
  function show(index) {
    active = (index + slides.length) % slides.length;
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
  show(0);
  find('#tour .controls').hidden = false;
})();
