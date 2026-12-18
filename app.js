(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------------
  // 0. Hydrate Portfolio Content from Shared Store
  // ------------------------------------------------------------------------
  let activeFilter = 'all';

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderArtVisual(item) {
    const style = item.artStyle || 'ring';
    const label = escapeHtml(item.artLabel || 'PROJECT');
    let artHtml = '<span class="art-ring"></span>';
    if (style === 'bars') {
      artHtml = '<div class="art-bars"><span></span><span></span><span></span><span></span></div>';
    } else if (style === 'serif') {
      artHtml = '<span class="art-serif">§</span>';
    } else if (style === 'cross') {
      artHtml = '<span class="art-cross"></span>';
    }
    return `
      <div class="work-visual-art">
        ${artHtml}
        <span class="art-label">${label}</span>
      </div>
    `;
  }

  function applyPortfolioData() {
    if (!window.PORTFOLIO_STORE) return;
    const data = window.PORTFOLIO_STORE.loadData();

    // Header & Identity
    const handleEl = document.getElementById('header-handle');
    const domainEl = document.querySelector('.header-domain');
    const brandSubEl = document.querySelector('.brand-sub');
    const brandNameEl = document.querySelector('.brand-name');
    if (handleEl) handleEl.textContent = data.identity.handle;
    if (domainEl) domainEl.textContent = data.identity.domain;
    if (brandSubEl) brandSubEl.textContent = data.identity.brandSub;
    if (brandNameEl) brandNameEl.textContent = data.identity.brandName;

    // Hero
    const line1El = document.querySelector('.hero-title-light .reveal-inner');
    const line2El = document.querySelector('.hero-title-bold .reveal-inner');
    const manifestoEl = document.getElementById('hero-manifesto');
    const ctaPrimaryEl = document.querySelector('#hero-cta-explore span:first-child');
    const ctaGhostEl = document.querySelector('#hero-scroll-works span');
    const heroEmailEl = document.getElementById('hero-email-link');

    if (line1El) line1El.textContent = data.hero.line1;
    if (line2El) line2El.textContent = data.hero.line2;
    if (manifestoEl) manifestoEl.textContent = data.hero.manifesto;
    if (ctaPrimaryEl) ctaPrimaryEl.textContent = data.hero.ctaPrimary;
    if (ctaGhostEl) ctaGhostEl.textContent = data.hero.ctaSecondary;
    if (heroEmailEl) {
      heroEmailEl.textContent = data.identity.email;
      heroEmailEl.href = `mailto:${data.identity.email}`;
    }

    // Triad
    data.triad.forEach((pillar) => {
      const btn = document.querySelector(`.triad-item[data-pillar="${pillar.key}"]`);
      if (btn) {
        const kicker = btn.querySelector('.triad-kicker');
        const title = btn.querySelector('.triad-title');
        const desc = btn.querySelector('.triad-desc');
        const tagsWrap = btn.querySelector('.triad-tags');
        if (kicker) kicker.textContent = pillar.kicker;
        if (title) title.textContent = pillar.title;
        if (desc) desc.textContent = pillar.description;
        if (tagsWrap && Array.isArray(pillar.tags)) {
          tagsWrap.innerHTML = pillar.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('');
        }
      }
      const stage = document.querySelector(`.stage-panel[data-stage="${pillar.key}"] .stage-caption`);
      if (stage && pillar.caption) {
        stage.textContent = pillar.caption;
      }
    });

    // Works Grid
    const worksGrid = document.getElementById('works-grid');
    if (worksGrid && Array.isArray(data.works)) {
      worksGrid.innerHTML = data.works
        .map((item, idx) => {
          const wideClass = item.wide ? ' work-card-wide' : '';
          const bgClass = `work-bg-${item.bgVariant || '1'}`;
          const categories = (item.category || 'visual').split(' ');
          const hiddenClass = activeFilter !== 'all' && !categories.includes(activeFilter) ? ' is-hidden' : '';

          return `
            <article class="work-card${wideClass}${hiddenClass} is-visible" data-category="${escapeHtml(item.category)}" data-work-idx="${idx}" id="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="Open case study: ${escapeHtml(item.title)}">
              <div class="work-card-visual ${escapeHtml(bgClass)}">
                ${renderArtVisual(item)}
                <span class="work-year">${escapeHtml(item.year)}</span>
              </div>
              <div class="work-card-body">
                <div class="work-meta">
                  <span>${escapeHtml(item.role)}</span>
                  <span>${escapeHtml(item.tags)}</span>
                </div>
                <h3 class="work-title">${escapeHtml(item.title)}</h3>
                <p class="work-summary">${escapeHtml(item.summary)}</p>
                <span class="work-open-cue">OPEN CASE STUDY ↗</span>
              </div>
            </article>
          `;
        })
        .join('');
    }

    // Footer
    const footerHeadline = document.querySelector('.footer-headline');
    if (footerHeadline) {
      footerHeadline.innerHTML = `${escapeHtml(data.footer.headlinePrefix)} <span class="serif-italic">${escapeHtml(data.footer.headlineItalic)}</span>`;
    }
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const copyEmailText = document.querySelector('.copy-email-text');
    if (copyEmailBtn) copyEmailBtn.dataset.email = data.identity.email;
    if (copyEmailText) copyEmailText.textContent = data.identity.email;

    const socialsWrap = document.querySelector('.footer-socials');
    if (socialsWrap && Array.isArray(data.footer.socials)) {
      socialsWrap.innerHTML = data.footer.socials
        .map((s) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)} ↗</a>`)
        .join('');
    }

    const copyrightEl = document.getElementById('footer-copyright');
    if (copyrightEl) copyrightEl.textContent = data.footer.copyright;
  }

  applyPortfolioData();
  window.addEventListener('storage', (e) => {
    if (e.key === window.PORTFOLIO_STORE?.STORAGE_KEY) {
      applyPortfolioData();
    }
  });

  // ------------------------------------------------------------------------
  // 1. Live Clock (Lagos WAT)
  // ------------------------------------------------------------------------
  const headerClock = document.getElementById('header-clock');
  const overlayClock = document.getElementById('overlay-clock');

  function updateClocks() {
    const data = window.PORTFOLIO_STORE ? window.PORTFOLIO_STORE.loadData() : null;
    const tz = data?.identity?.timezone || 'Africa/Lagos';
    const tzLabel = data?.identity?.tzLabel || 'WAT';
    const now = new Date();
    const watTime = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now);

    const fullTime = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now);

    if (headerClock) headerClock.textContent = `${watTime} ${tzLabel}`;
    if (overlayClock) overlayClock.textContent = `${fullTime} ${tzLabel}`;
  }

  updateClocks();
  setInterval(updateClocks, 1000);

  // ------------------------------------------------------------------------
  // 2. Scroll Progress & Header Polarity Shift
  // ------------------------------------------------------------------------
  const scrollProgress = document.getElementById('scroll-progress');
  const siteHeader = document.getElementById('site-header');
  const heroSection = document.getElementById('hero');

  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (siteHeader && heroSection) {
      const heroBottom = heroSection.offsetHeight - 90;
      if (scrollY >= heroBottom) {
        siteHeader.classList.add('is-dark');
      } else {
        siteHeader.classList.remove('is-dark');
      }
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ------------------------------------------------------------------------
  // 3. Hero Silhouette Subtle Mouse Parallax
  // ------------------------------------------------------------------------
  const silhouetteWrap = document.getElementById('hero-silhouette-wrap');

  if (silhouetteWrap && !prefersReducedMotion) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    window.addEventListener(
      'mousemove',
      (e) => {
        const xRatio = e.clientX / window.innerWidth - 0.5;
        const yRatio = e.clientY / window.innerHeight - 0.5;
        targetX = xRatio * -18;
        targetY = yRatio * -10;
      },
      { passive: true }
    );

    function animateParallax() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      silhouetteWrap.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      requestAnimationFrame(animateParallax);
    }

    requestAnimationFrame(animateParallax);
  }

  // ------------------------------------------------------------------------
  // 4. Custom Magnetic Cursor
  // ------------------------------------------------------------------------
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  if (cursorDot && cursorRing && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        document.body.classList.add('cursor-active');
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
      },
      { passive: true }
    );

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('a, button, .triad-item, .work-card')) {
        document.body.classList.add('cursor-hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('a, button, .triad-item, .work-card')) {
        document.body.classList.remove('cursor-hover');
      }
    });
  }

  // ------------------------------------------------------------------------
  // 5. Full-Screen Kinetic Navigation Overlay
  // ------------------------------------------------------------------------
  const menuTrigger = document.getElementById('menu-trigger');
  const navOverlay = document.getElementById('nav-overlay');
  const navCloseBtn = document.getElementById('nav-close-btn');
  const overlayLinks = document.querySelectorAll('.overlay-link');

  function openMenu() {
    if (!navOverlay || !menuTrigger) return;
    navOverlay.classList.add('is-open');
    navOverlay.setAttribute('aria-hidden', 'false');
    menuTrigger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (!navOverlay || !menuTrigger) return;
    navOverlay.classList.remove('is-open');
    navOverlay.setAttribute('aria-hidden', 'true');
    menuTrigger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuTrigger) menuTrigger.addEventListener('click', openMenu);
  if (navCloseBtn) navCloseBtn.addEventListener('click', closeMenu);
  overlayLinks.forEach((link) => link.addEventListener('click', closeMenu));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navOverlay && navOverlay.classList.contains('is-open')) {
      closeMenu();
    }
  });

  // Hero "Selected Works" ghost button scroll
  const heroScrollWorks = document.getElementById('hero-scroll-works');
  if (heroScrollWorks) {
    heroScrollWorks.addEventListener('click', () => {
      const worksEl = document.getElementById('works');
      if (worksEl) worksEl.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ------------------------------------------------------------------------
  // 6. Interactive Triad Discipline Switcher
  // ------------------------------------------------------------------------
  const triadButtons = document.querySelectorAll('.triad-item');
  const stagePanels = document.querySelectorAll('.stage-panel');

  function activatePillar(pillarKey) {
    triadButtons.forEach((btn) => {
      const isMatch = btn.dataset.pillar === pillarKey;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    stagePanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.stage === pillarKey);
    });
  }

  triadButtons.forEach((btn) => {
    btn.addEventListener('click', () => activatePillar(btn.dataset.pillar));
    btn.addEventListener('mouseenter', () => activatePillar(btn.dataset.pillar));
  });

  // ------------------------------------------------------------------------
  // 7. Selected Works Filter
  // ------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      document.querySelectorAll('.work-card').forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const shouldShow = activeFilter === 'all' || categories.includes(activeFilter);
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  // ------------------------------------------------------------------------
  // 8. Copy Email Interaction
  // ------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailBadge = document.getElementById('copy-email-badge');

  if (copyEmailBtn && copyEmailBadge) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'hello@tonyetaylor.com';
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBadge.textContent = 'COPIED ✓';
        setTimeout(() => {
          copyEmailBadge.textContent = 'COPY EMAIL';
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // ------------------------------------------------------------------------
  // 9. Scroll-Triggered Reveal Animations
  // ------------------------------------------------------------------------
  const revealTargets = document.querySelectorAll(
    '.section-header-row, .triad-item, .triad-stage, .works-header, .synthesis-left, .synth-step, .footer-top, .footer-cta-row'
  );

  revealTargets.forEach((el) => el.setAttribute('data-reveal', ''));

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // ------------------------------------------------------------------------
  // 10. Case Study & Motion Reel Modal
  // ------------------------------------------------------------------------
  const caseModal = document.getElementById('case-study-modal');
  const caseBackdrop = document.getElementById('case-modal-backdrop');
  const caseCloseBtn = document.getElementById('case-close-btn');
  const casePrevBtn = document.getElementById('case-prev-btn');
  const caseNextBtn = document.getElementById('case-next-btn');
  let activeCaseIndex = 0;

  function renderCaseModal(idx) {
    if (!window.PORTFOLIO_STORE || !caseModal) return;
    const works = window.PORTFOLIO_STORE.loadData().works || [];
    if (!works.length) return;
    activeCaseIndex = ((idx % works.length) + works.length) % works.length;
    const item = works[activeCaseIndex];
    const cs = item.caseStudy || {};

    document.getElementById('case-modal-meta').textContent = `0${activeCaseIndex + 1} // ${item.tags || 'CASE STUDY'}`;
    document.getElementById('case-modal-title').textContent = item.title;
    document.getElementById('case-modal-summary').textContent = item.summary;
    document.getElementById('case-client').textContent = cs.client || 'Selected Work';
    document.getElementById('case-timeline').textContent = cs.timeline || item.year;
    document.getElementById('case-role').textContent = item.role;
    document.getElementById('case-year').textContent = item.year;
    document.getElementById('case-challenge').textContent = cs.challenge || item.summary;
    document.getElementById('case-approach').textContent = cs.approach || 'Crafted end-to-end across design and engineering.';

    const banner = document.getElementById('case-hero-banner');
    const visual = document.getElementById('case-hero-visual');
    const badge = document.getElementById('case-hero-badge');
    banner.className = `case-hero-banner work-bg-${item.bgVariant || '1'}`;

    if (item.videoUrl) {
      visual.innerHTML = `<video src="${escapeHtml(item.videoUrl)}" autoplay loop muted playsinline controls></video>`;
      badge.textContent = 'MOTION REEL';
    } else {
      visual.innerHTML = renderArtVisual(item);
      badge.textContent = `${item.artLabel || 'SPECIMEN'} · ${item.year}`;
    }

    const metricsRow = document.getElementById('case-metrics-row');
    const metrics = Array.isArray(cs.metrics) ? cs.metrics : [];
    metricsRow.innerHTML = metrics
      .map(
        (m) => `
        <div class="case-metric-box">
          <span class="case-metric-val">${escapeHtml(m.value)}</span>
          <span class="case-metric-label">${escapeHtml(m.label)}</span>
        </div>
      `
      )
      .join('');

    const delivWrap = document.getElementById('case-deliverables-tags');
    const deliverables = Array.isArray(cs.deliverables) ? cs.deliverables : [];
    delivWrap.innerHTML = deliverables.map((d) => `<span>${escapeHtml(d)}</span>`).join('');

    const footerWrap = document.getElementById('case-modal-footer');
    footerWrap.innerHTML = item.url
      ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="hero-cta-primary">Visit Live Project ↗</a>`
      : `<span class="mono-label" style="color:var(--bone-muted);">WANT A SIMILAR BUILD? EMAIL HELLO@TONYETAYLOR.COM</span>`;
  }

  function openCaseModal(idx) {
    if (!caseModal) return;
    renderCaseModal(idx);
    caseModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCaseModal() {
    if (!caseModal || caseModal.hidden) return;
    caseModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.getElementById('works-grid')?.addEventListener('click', (e) => {
    const card = e.target.closest('.work-card');
    if (!card) return;
    openCaseModal(Number(card.dataset.workIdx || 0));
  });

  document.getElementById('works-grid')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.work-card');
      if (!card) return;
      e.preventDefault();
      openCaseModal(Number(card.dataset.workIdx || 0));
    }
  });

  caseBackdrop?.addEventListener('click', closeCaseModal);
  caseCloseBtn?.addEventListener('click', closeCaseModal);
  casePrevBtn?.addEventListener('click', () => renderCaseModal(activeCaseIndex - 1));
  caseNextBtn?.addEventListener('click', () => renderCaseModal(activeCaseIndex + 1));

  window.addEventListener('keydown', (e) => {
    if (!caseModal || caseModal.hidden) return;
    if (e.key === 'Escape') closeCaseModal();
    if (e.key === 'ArrowLeft') renderCaseModal(activeCaseIndex - 1);
    if (e.key === 'ArrowRight') renderCaseModal(activeCaseIndex + 1);
  });
})();
