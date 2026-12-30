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

// News: small independent desktop window, compact dialog on mobile or when blocked.
const newsViewer = document.querySelector('#news-viewer');
if (newsViewer) {
  let activePopup = null;
  function setupNewsViewer(root, eventPhotos, text, heading, close, keyboardTarget) {
    const title = root.querySelector('#news-viewer-title');
    const full = root.querySelector('[data-news-full]');
    const caption = root.querySelector('[data-news-caption]');
    const detail = root.querySelector('[data-news-detail-text]');
    const controls = root.querySelector('[data-news-controls]');
    const count = root.querySelector('[data-news-count]');
    const prev = root.querySelector('[data-news-prev]');
    const next = root.querySelector('[data-news-next]');
    let index = 0;
    function show(n) {
      if (!eventPhotos.length) return;
      index = (n + eventPhotos.length) % eventPhotos.length;
      const photo = eventPhotos[index];
      full.alt = photo.alt;
      full.src = photo.url;
      caption.textContent = photo.caption;
      count.textContent = (index + 1) + ' / ' + eventPhotos.length;
    }
    title.textContent = heading;
    detail.textContent = text;
    detail.hidden = !text;
    full.hidden = caption.hidden = controls.hidden = !eventPhotos.length;
    prev.hidden = next.hidden = eventPhotos.length < 2;
    prev.onclick = () => show(index - 1);
    next.onclick = () => show(index + 1);
    root.querySelector('[data-news-close]').onclick = close;
    keyboardTarget.onkeydown = event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      } else if (eventPhotos.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault();
        show(index + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    };
    if (eventPhotos.length) show(0);
  }
  function openCompactWindow(eventPhotos, text, heading, opener) {
    // Mobile browsers usually cannot honor popup dimensions; use the compact dialog there.
    if (window.matchMedia('(max-width: 640px), (pointer: coarse)').matches) return false;
    const width = Math.min(680, screen.availWidth - 40);
    const height = Math.min(600, screen.availHeight - 80);
    if (width < 300 || height < 300) return false;
    const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - width) / 2));
    const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - height) / 2));
    if (activePopup && !activePopup.closed) activePopup.close();
    const win = window.open('', '_blank', 'popup=yes,width=' + width + ',height=' + height + ',left=' + left + ',top=' + top + ',resizable=no,scrollbars=yes,menubar=no,toolbar=no,location=no,status=no');
    if (!win || win.closed) return false;
    try {
      const doc = win.document;
      doc.documentElement.lang = 'en';
      doc.title = 'Yoon Lab · News photo';
      const meta = doc.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width, initial-scale=1';
      doc.head.append(meta);
      const style = doc.createElement('style');
      style.textContent = `
        *{box-sizing:border-box}html{background:#101e30;color:#fff}
        body{margin:0;font:14px/1.45 Inter,"Segoe UI",Arial,sans-serif}
        [hidden]{display:none!important}
        .gallery-viewer-inner{display:grid;gap:10px;padding:14px}
        .gallery-viewer-top,.gallery-viewer-controls{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .gallery-viewer-top p{margin:0;font-weight:650;min-width:0;font-size:14px}
        img{display:block;width:100%;height:auto;max-height:calc(100vh - 140px);min-height:0;object-fit:contain;background:#071423;border-radius:5px}
        button{flex:none;padding:6px 10px;color:#fff;border:1px solid #8796a9;background:#25374d;border-radius:5px;font:inherit;cursor:pointer}
        button:hover{background:#354c67}button:focus-visible{outline:2px solid #d6a21e;outline-offset:3px}
        [data-news-caption],[data-news-detail-text]{margin:0;color:#d8e0e9;font-size:13px}
        [data-news-count]{margin-inline:auto;color:#d8e0e9}
      `;
      doc.head.append(style);
      const body = doc.importNode(newsViewer.querySelector('.gallery-viewer-inner'), true);
      doc.body.replaceChildren(body);
      setupNewsViewer(body, eventPhotos, text, heading, () => win.close(), doc);
      activePopup = win;
      win.addEventListener('pagehide', () => { if (!window.closed) opener.focus({preventScroll:true}); }, {once:true});
      win.focus();
      return true;
    } catch (error) {
      win.close();
      return false;
    }
  }
  document.querySelectorAll('[data-news-open]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const template = link.parentElement.querySelector('template[data-news-content]');
      if (!template) return;
      const eventPhotos = Array.from(template.content.querySelectorAll('[data-news-photo]'), photo => ({
        url: new URL(photo.getAttribute('href'), document.baseURI).href,
        alt: photo.dataset.alt || photo.textContent,
        caption: photo.dataset.caption
      }));
      const text = template.content.querySelector('[data-news-detail]')?.textContent || '';
      if (!eventPhotos.length && !text) return;
      if (openCompactWindow(eventPhotos, text, link.dataset.newsTitle, link)) {
        event.preventDefault();
        return;
      }
      if (typeof newsViewer.showModal !== 'function') return;
      event.preventDefault();
      setupNewsViewer(newsViewer, eventPhotos, text, link.dataset.newsTitle, () => newsViewer.close(), newsViewer);
      newsViewer.onclose = () => {
        newsViewer.querySelector('[data-news-full]').removeAttribute('src');
        link.focus({preventScroll:true});
      };
      newsViewer.showModal();
    });
  });
  newsViewer.addEventListener('click', event => { if (event.target === newsViewer) newsViewer.close(); });
}


// Publications: reveal the return link once the year index has scrolled out of view.
const publicationYearNav = document.querySelector('.publication-year-nav');
const publicationBackTop = document.querySelector('[data-publication-back-top]');
if (publicationYearNav && publicationBackTop) {
  let pendingPublicationScroll = false;
  const syncPublicationTop = () => {
    publicationBackTop.hidden = publicationYearNav.getBoundingClientRect().bottom > 0;
    pendingPublicationScroll = false;
  };
  const queuePublicationTop = () => {
    if (pendingPublicationScroll) return;
    pendingPublicationScroll = true;
    window.requestAnimationFrame(syncPublicationTop);
  };
  syncPublicationTop();
  window.addEventListener('scroll', queuePublicationTop, { passive: true });
  window.addEventListener('resize', queuePublicationTop, { passive: true });
  window.addEventListener('pageshow', queuePublicationTop);
}
