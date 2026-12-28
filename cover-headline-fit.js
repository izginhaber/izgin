/* Dört manşetin başlıklarını fotoğraf çerçevesinin genişliğine uydur. */
(() => {
  const titles = Array.from(document.querySelectorAll('.headline-photo .photo-hook'));
  if (!titles.length) return;
  let scheduled = false;
  const previous = new WeakMap();
  const ranges = titles.map(title => {
    const range = document.createRange();
    range.selectNodeContents(title);
    return range;
  });

  function fit(force = false) {
    titles.forEach((title, i) => {
      const photo = title.closest('.headline-photo');
      const width = title.clientWidth, height = photo.clientHeight;
      const dimensions = width + ':' + height;
      if (!width || !height || (!force && previous.get(title) === dimensions)) return;
      previous.set(title, dimensions);
      const range = ranges[i];
      const baseline = Math.max(28, Math.min(43, width * 0.075));
      const limit = Math.max(baseline, Math.min(120, width * 0.19));
      const heightBudget = height * 0.47;

      function measure(size) {
        title.style.fontSize = size + 'px';
        const box = title.getBoundingClientRect();
        const lines = Array.from(range.getClientRects()).filter(r => r.width > 0);
        return {
          count: lines.length,
          fits: box.height <= heightBudget && lines.every(r => r.left >= box.left - 0.5 && r.right <= box.right + 0.5)
        };
      }

      const base = measure(baseline);
      const allowedLines = Math.max(1, base.count);
      let low = base.fits ? baseline : 18, high = limit;
      for (let n = 0; n < 13; n++) {
        const mid = (low + high) / 2;
        const result = measure(mid);
        if (result.fits && result.count <= allowedLines) low = mid;
        else high = mid;
      }
      title.style.fontSize = (Math.floor(low * 10) / 10) + 'px';
    });
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; fit(); });
  }

  fit(true);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedule);
    titles.forEach(title => observer.observe(title.closest('.headline-photo')));
  }
  window.addEventListener('resize', schedule, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fit(true));
})();
