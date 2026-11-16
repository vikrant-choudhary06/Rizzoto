(() => {
  'use strict';
  const guides = window.RIZZOTO_GUIDES;
  const page = document.querySelector('#page');
  const home = page.innerHTML;
  const navigation = document.querySelector('#navigation');
  const outline = document.querySelector('#outline-links');
  const sidebar = document.querySelector('#sidebar');
  const menuToggle = document.querySelector('#menu-toggle');
  const overlay = document.querySelector('#mobile-overlay');
  const dialog = document.querySelector('#search-dialog');
  const searchInput = document.querySelector('#search-input');
  const results = document.querySelector('#search-results');
  const main = document.querySelector('#main');
  let observer;
  let toastTimer;

  const groups = ['Start here', 'Restaurant', 'Hotel PMS', 'Business operations', 'Reference'];
  navigation.innerHTML =
    `<div class="nav-group"><a href="#/" data-page="home">Introduction</a></div>` +
    groups
      .map(
        (group) =>
          `<div class="nav-group"><h2>${group}</h2>${guides
            .filter((guide) => guide.group === group)
            .map((guide) => `<a href="#/${guide.id}" data-page="${guide.id}">${guide.label}</a>`)
            .join('')}</div>`,
      )
      .join('');

  // Search indexes only our authored documentation, never data from the product.
  const index = guides.map((guide) => {
    const text = document.createElement('div');
    text.innerHTML = guide.body;
    return {
      guide,
      text: `${guide.title} ${guide.label} ${guide.description} ${text.textContent}`.toLowerCase(),
    };
  });

  function closeMenu() {
    sidebar.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    overlay.hidden = true;
  }

  menuToggle.addEventListener('click', () => {
    const open = !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    overlay.hidden = !open;
  });
  overlay.addEventListener('click', closeMenu);
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  function updateOutline() {
    observer?.disconnect();
    const headings = [...page.querySelectorAll('h2')];
    outline.replaceChildren();
    headings.forEach((heading, i) => {
      if (!heading.id) heading.id = `section-${i + 1}`;
      const link = document.createElement('a');
      link.href = `#${heading.id}`;
      link.textContent = heading.textContent;
      link.addEventListener('click', (event) => {
        event.preventDefault();
        heading.scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
      });
      outline.append(link);
    });
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          [...outline.children].forEach((link) =>
            link.classList.toggle('active', link.hash === `#${entry.target.id}`),
          );
        }
      },
      { rootMargin: '-100px 0px -60% 0px' },
    );
    headings.forEach((heading) => observer.observe(heading));
  }

  function render() {
    if (location.hash === '#main') {
      main.focus();
      return;
    }
    const id = location.hash.replace(/^#\/?/, '') || 'home';
    const guide = guides.find((item) => item.id === id);
    if (id === 'home') {
      page.innerHTML = home;
      document.title = 'Product guide · Rizzoto';
    } else if (guide) {
      const i = guides.indexOf(guide);
      const previous = guides[i - 1];
      const next = guides[i + 1];
      const words = index[i].text.split(/\s+/).length;
      page.innerHTML = `<article class="article"><div class="breadcrumbs"><a href="#/">Documentation</a><span>/</span><span>${guide.group}</span></div>
        <div class="eyebrow">${guide.group.toUpperCase()}</div><h1>${guide.title}</h1><p class="article-summary">${guide.description}</p>
        <div class="article-meta"><span>Rizzoto product guide</span><span>${Math.max(2, Math.ceil(words / 190))} min read</span></div>
        <div class="article-body">${guide.body}</div></article><nav class="next-pages" aria-label="Previous and next guides">
        ${previous ? `<a href="#/${previous.id}"><small>← Previous</small><span>${previous.label}</span></a>` : ''}
        ${next ? `<a class="next" href="#/${next.id}"><small>Next →</small><span>${next.label}</span></a>` : ''}</nav>`;
      document.title = `${guide.title} · Rizzoto docs`;
    } else {
      page.innerHTML =
        '<div class="eyebrow">PAGE NOT FOUND</div><h1>This guide has moved<br>off the menu.</h1><p class="lead">We couldn’t find that documentation page. Browse the navigation or search for what you need.</p><a class="button primary" href="#/">Back to the guide →</a>';
      document.title = 'Guide not found · Rizzoto docs';
    }
    navigation.querySelectorAll('[data-page]').forEach((link) => {
      if (link.dataset.page === id) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    updateOutline();
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function search() {
    const terms = searchInput.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches = index
      .filter((item) => terms.every((term) => item.text.includes(term)))
      .sort((a, b) => {
        const score = (item) =>
          terms.reduce(
            (sum, term) =>
              sum +
              (item.guide.title.toLowerCase().includes(term) ? 10 : 0) +
              (item.guide.label.toLowerCase().includes(term) ? 5 : 0) +
              Math.min(6, item.text.split(term).length - 1),
            0,
          );
        return score(b) - score(a);
      })
      .slice(0, 8);
    results.replaceChildren();
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'search-empty';
      empty.textContent = 'No matching guide. Try “room”, “payment”, “offline” or “staff”.';
      results.append(empty);
    }
    matches.forEach(({ guide }) => {
      const link = document.createElement('a');
      link.className = 'search-result';
      link.href = `#/${guide.id}`;
      link.innerHTML = `<small>${guide.group}</small><strong>${guide.title} <span aria-hidden="true">↗</span></strong><p>${guide.description}</p>`;
      link.addEventListener('click', () => {
        dialog.close();
        main.focus({ preventScroll: true });
      });
      results.append(link);
    });
  }

  function openSearch() {
    if (dialog.open) return;
    closeMenu();
    searchInput.value = '';
    search();
    dialog.showModal();
    searchInput.focus();
  }
  document.querySelector('#search-open').addEventListener('click', openSearch);
  document.querySelector('#search-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  searchInput.addEventListener('input', search);
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      results.querySelector('a')?.focus();
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      results.querySelector('a')?.click();
    }
  });
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
    if (event.key === 'Escape') closeMenu();
  });
  if (/Mac|iPhone|iPad/.test(navigator.platform))
    document.querySelector('.search-trigger kbd').textContent = '⌘ K';

  document.querySelector('#copy-link').addEventListener('click', async () => {
    const toast = document.querySelector('#toast');
    try {
      await navigator.clipboard.writeText(location.href);
      toast.textContent = 'Page link copied';
    } catch {
      toast.textContent = 'Copy this page’s address from your browser';
    }
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2500);
  });
  window.addEventListener('hashchange', render);
  render();
})();
