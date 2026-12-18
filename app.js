(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------------
  // 1. Live Clock (Lagos WAT)
  // ------------------------------------------------------------------------
  const headerClock = document.getElementById('header-clock');
  const overlayClock = document.getElementById('overlay-clock');

  function updateClocks() {
    const now = new Date();
    const watTime = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Lagos',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now);

    const fullTime = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Lagos',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now);

    if (headerClock) headerClock.textContent = `${watTime} WAT`;
    if (overlayClock) overlayClock.textContent = `${fullTime} WAT`;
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

    const interactiveEls = document.querySelectorAll('a, button, .triad-item, .work-card');
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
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
  const workCards = document.querySelectorAll('.work-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      workCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const shouldShow = filter === 'all' || categories.includes(filter);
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
    '.section-header-row, .triad-item, .triad-stage, .works-header, .work-card, .synthesis-left, .synth-step, .footer-top, .footer-cta-row'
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
})();
