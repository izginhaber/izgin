/* Haber başlığını fotoğraf çerçevesinin genişliğine göre ölçekle. */
(() => {
  const title = document.querySelector('.article h1');
  if (!title) return;
  const range = document.createRange();
  range.selectNodeContents(title);
  let previousWidth = 0;
  let scheduled = false;

  function measure(size) {
    title.style.fontSize = size + 'px';
    const box = title.getBoundingClientRect();
    const lines = Array.from(range.getClientRects()).filter(r => r.width > 0);
    return {
      count: lines.length,
      within: lines.every(r => r.left >= box.left - 0.5 && r.right <= box.right + 0.5)
    };
  }

  function fit(force = false) {
    const width = title.clientWidth;
    if (!width || (!force && width === previousWidth)) return;
    previousWidth = width;
    const initial = Math.max(29, Math.min(46, width * 0.072));
    const maximum = Math.max(initial, Math.min(140, width * 0.19));
    const base = measure(initial);
    // Kısa başlıklar tek, uzun başlıklar iki veya gerekirse daha fazla satırda kalır.
    const allowedLines = Math.max(1, base.count);
    let lo = initial, hi = maximum;
    for (let i = 0; i < 13; i++) {
      const middle = (lo + hi) / 2;
      const result = measure(middle);
      if (result.within && result.count <= allowedLines) lo = middle;
      else hi = middle;
    }
    title.style.fontSize = (Math.floor(lo * 10) / 10) + 'px';
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      fit();
    });
  }

  fit(true);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedule);
    observer.observe(title);
  }
  window.addEventListener('resize', schedule, {passive: true});
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => fit(true));
  }
})();
