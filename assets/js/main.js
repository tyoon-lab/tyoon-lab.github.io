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

// News photo/details viewer: reuse gallery styles, keep each event's photos separate.
const newsViewer = document.querySelector('#news-viewer');
if (newsViewer && typeof newsViewer.showModal === 'function') {
  const title = newsViewer.querySelector('#news-viewer-title');
  const full = newsViewer.querySelector('[data-news-full]');
  const caption = newsViewer.querySelector('[data-news-caption]');
  const detail = newsViewer.querySelector('[data-news-detail-text]');
  const controls = newsViewer.querySelector('[data-news-controls]');
  const count = newsViewer.querySelector('[data-news-count]');
  const prev = newsViewer.querySelector('[data-news-prev]');
  const next = newsViewer.querySelector('[data-news-next]');
  let eventPhotos = [], index = 0, opener = null;
  function showNewsPhoto(n) {
    if (!eventPhotos.length) return;
    index = (n + eventPhotos.length) % eventPhotos.length;
    const photo = eventPhotos[index];
    full.alt = photo.dataset.alt || photo.textContent;
    full.src = photo.href;
    caption.textContent = photo.dataset.caption;
    count.textContent = (index + 1) + ' / ' + eventPhotos.length;
  }
  document.querySelectorAll('[data-news-open]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const template = link.parentElement.querySelector('template[data-news-content]');
      if (!template) return;
      eventPhotos = Array.from(template.content.querySelectorAll('[data-news-photo]'));
      const text = template.content.querySelector('[data-news-detail]')?.textContent || '';
      if (!eventPhotos.length && !text) return;
      event.preventDefault();
      opener = link;
      title.textContent = link.dataset.newsTitle;
      detail.textContent = text;
      detail.hidden = !text;
      full.hidden = caption.hidden = controls.hidden = !eventPhotos.length;
      prev.hidden = next.hidden = eventPhotos.length < 2;
      if (eventPhotos.length) showNewsPhoto(0);
      newsViewer.showModal();
    });
  });
  prev.addEventListener('click', () => showNewsPhoto(index - 1));
  next.addEventListener('click', () => showNewsPhoto(index + 1));
  newsViewer.querySelector('[data-news-close]').addEventListener('click', () => newsViewer.close());
  newsViewer.addEventListener('keydown', event => {
    if (eventPhotos.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      showNewsPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  newsViewer.addEventListener('click', event => { if (event.target === newsViewer) newsViewer.close(); });
  newsViewer.addEventListener('close', () => {
    full.removeAttribute('src');
    if (opener) opener.focus({preventScroll:true});
  });
}
