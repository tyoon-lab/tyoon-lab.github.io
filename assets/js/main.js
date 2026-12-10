const navToggle = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
}

const viewer = document.querySelector('#gallery-viewer');
const photos = Array.from(document.querySelectorAll('[data-gallery-photo]'));
if (viewer && typeof viewer.showModal === 'function' && photos.length) {
  const full = viewer.querySelector('[data-gallery-full]');
  const caption = viewer.querySelector('#gallery-viewer-caption');
  const counter = viewer.querySelector('[data-gallery-count]');
  let index = 0;
  let opener = null;
  function showPhoto(next) {
    index = (next + photos.length) % photos.length;
    const photo = photos[index];
    full.src = photo.href;
    full.alt = photo.querySelector('img').alt;
    caption.textContent = photo.dataset.caption;
    counter.textContent = (index + 1) + ' / ' + photos.length;
  }
  photos.forEach((photo, i) => photo.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    opener = photo;
    showPhoto(i);
    viewer.showModal();
  }));
  viewer.querySelector('[data-gallery-close]').addEventListener('click', () => viewer.close());
  viewer.querySelector('[data-gallery-prev]').addEventListener('click', () => showPhoto(index - 1));
  viewer.querySelector('[data-gallery-next]').addEventListener('click', () => showPhoto(index + 1));
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => { if (opener) opener.focus(); });
}
