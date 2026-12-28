/* Haber fotoğraflarını kırpmadan, tam ekranda göster. */
(() => {
  const photos = Array.from(document.querySelectorAll('.article img'));
  if (!photos.length) return;

  const viewer = document.createElement('dialog');
  viewer.className = 'photo-viewer';
  viewer.setAttribute('aria-label', 'Büyük fotoğraf');
  viewer.innerHTML = '<img class="photo-viewer-image" alt=""><button class="photo-viewer-close" type="button" aria-label="Fotoğrafı kapat" autofocus>×</button>';
  const fullPhoto = viewer.querySelector('img');
  const closeButton = viewer.querySelector('button');
  document.body.append(viewer);
  let activePhoto = null;

  function open(photo) {
    if (viewer.open) return;
    activePhoto = photo;
    fullPhoto.src = photo.currentSrc || photo.src;
    fullPhoto.alt = photo.alt || 'Haber fotoğrafı';
    viewer.showModal();
    document.documentElement.classList.add('photo-viewer-open');
    closeButton.focus({preventScroll: true});
  }
  photos.forEach((photo) => {
    photo.classList.add('photo-expandable');
    photo.tabIndex = 0;
    photo.setAttribute('role', 'button');
    photo.setAttribute('aria-label', 'Fotoğrafı büyüt: ' + (photo.alt || 'Haber fotoğrafı'));
    photo.setAttribute('aria-haspopup', 'dialog');
    photo.addEventListener('click', () => open(photo));
    photo.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open(photo);
      }
    });
  });

  closeButton.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('photo-viewer-open');
    fullPhoto.removeAttribute('src');
    if (activePhoto) activePhoto.focus({preventScroll: true});
    activePhoto = null;
  });
})();
