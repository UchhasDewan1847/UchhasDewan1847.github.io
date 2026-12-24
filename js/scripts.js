// ==================== Dark Mode ====================
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

applyTheme(localStorage.getItem('theme') || 'light');

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  applyTheme(next);
});

// ==================== Font Size Toggle ====================
const fontToggle = document.getElementById('font-toggle');
if (fontToggle) {
  const fontSizes = ['normal', 'large', 'xl'];
  const fontLabels = { normal: 'A', large: 'A+', xl: 'A++' };

  function applyFontSize(size) {
    document.documentElement.setAttribute('data-font', size === 'normal' ? '' : size);
    if (size === 'normal') document.documentElement.removeAttribute('data-font');
    fontToggle.textContent = fontLabels[size];
    fontToggle.title = size === 'normal' ? 'Increase font size' : size === 'large' ? 'Increase font size more' : 'Reset font size';
  }

  const saved = localStorage.getItem('fontsize') || 'normal';
  applyFontSize(saved);

  fontToggle.addEventListener('click', () => {
    const current = localStorage.getItem('fontsize') || 'normal';
    const next = fontSizes[(fontSizes.indexOf(current) + 1) % fontSizes.length];
    localStorage.setItem('fontsize', next);
    applyFontSize(next);
  });
}

// ==================== Scroll Reveal ====================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  revealObserver.observe(el);
});

// ==================== Certificate Filters (certificates.html only) ====================
const filterBtns = document.querySelectorAll('.cert-filter-btn');
if (filterBtns.length) {
  const allCards = document.querySelectorAll('.cert-card-v2[data-category]');

  // Only run cert-specific logic when cert cards actually exist on this page.
  // (projects.html reuses .cert-filter-btn for styling but has no .cert-card-v2)
  if (allCards.length) {
    // Keep cert-page header description in sync
    const certDesc = document.querySelector('.cert-page-header p');
    if (certDesc) {
      certDesc.textContent = `${allCards.length} certificates — online courses, specializations, workshops & extracurricular achievements`;
    }

    // Update filter button counts dynamically
    filterBtns.forEach(btn => {
      const filter = btn.dataset.filter;
      const countEl = btn.querySelector('.cert-count');
      if (!countEl) return;
      const n = filter === 'all'
        ? allCards.length
        : document.querySelectorAll(`.cert-card-v2[data-category="${filter}"]`).length;
      countEl.textContent = n;
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      allCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

// ==================== Project Filters (projects.html only) ====================
const projFilterBtns = document.querySelectorAll('.proj-filter-btn');
if (projFilterBtns.length) {
  const allProjCards = document.querySelectorAll('.proj-card[data-category]');

  // Update project filter button counts dynamically
  projFilterBtns.forEach(btn => {
    const filter = btn.dataset.filter;
    const countEl = btn.querySelector('.cert-count');
    if (!countEl) return;
    const n = filter === 'all'
      ? allProjCards.length
      : document.querySelectorAll(`.proj-card[data-category="${filter}"]`).length;
    countEl.textContent = n;
  });

  projFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      projFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      allProjCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

// ==================== Book Filters (books.html only) ====================
const bookFilterBtns = document.querySelectorAll('.book-filter-btn');
if (bookFilterBtns.length) {
  const allBookCards = document.querySelectorAll('.book-card[data-category]');

  bookFilterBtns.forEach(btn => {
    const filter = btn.dataset.filter;
    const countEl = btn.querySelector('.cert-count');
    if (!countEl) return;
    const n = filter === 'all'
      ? allBookCards.length
      : document.querySelectorAll(`.book-card[data-category="${filter}"]`).length;
    countEl.textContent = n;
  });

  bookFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      bookFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      allBookCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

// ==================== Active Nav on Scroll ====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));
