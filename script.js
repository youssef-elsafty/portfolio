/* ═══════════════════════════════════════════════════════════════════
   YOUSSEF ELSAFTY — ELITE PORTFOLIO  |  script.js
   Complete redesign. Drop this file in-place of the original.
   All original functions preserved + new elite interactions layered on.
═══════════════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────────────────────────
   ENTRY POINT
───────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // ── Core AOS ───────────────────────────────────────────────────
  if (window.AOS) {
    AOS.init({
      once:     true,
      offset:   80,
      duration: 860,
      easing:   'ease-out-cubic',
    });
  }

  // ── Feature inits ───────────────────────────────────────────────
  initPreloader();
  initCustomCursor();
  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initActiveNavLink();
  initRevealAnimations();
  initCardGlowEffect();
  initTypedEffect();
  initParticles();
  initCertificateFilters();
  initCertificatesModal();
  initContactForm();
  initCountUp();
  initSectionParallax();
});


/* ─────────────────────────────────────────────────────────────────
   1. PRELOADER
   Fades out after window fully loads.
───────────────────────────────────────────────────────────────── */
function initPreloader() {
  const loader = document.getElementById('preloader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('done'), 650);
  });

  // Safety: remove after 4s regardless
  setTimeout(() => loader.classList.add('done'), 4000);
}


/* ─────────────────────────────────────────────────────────────────
   2. CUSTOM CURSOR
   Dot follows mouse instantly. Ring follows with smooth lag.
   Body classes drive hover state CSS changes.
───────────────────────────────────────────────────────────────── */
function initCustomCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  // Disable on touch devices
  if (window.matchMedia('(hover: none)').matches) {
    dot.style.display = ring.style.display = 'none';
    return;
  }

  let mx = 0, my = 0;
  let rx = 0, ry = 0;
  let rafId;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  function animateRing() {
    // Lerp ring toward mouse
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    rafId = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Cursor state: clickable elements
  const linkEls = document.querySelectorAll(
    'a, button, .skill-pill, .cert-card, .filter-btn, label, .nav-link, .menu-btn'
  );
  linkEls.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-link'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-link'));
  });

  // Cursor state: cards (larger hover state)
  const cardEls = document.querySelectorAll('.card, .timeline-item');
  cardEls.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // Hide when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
}


/* ─────────────────────────────────────────────────────────────────
   3. SCROLL PROGRESS BAR
   Thin gradient line at the top of viewport.
───────────────────────────────────────────────────────────────── */
function initScrollProgress() {
  const bar = document.getElementById('scroll-bar');
  if (!bar) return;

  const update = () => {
    const scrolled = window.scrollY;
    const total    = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = ((scrolled / total) * 100).toFixed(2) + '%';
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}


/* ─────────────────────────────────────────────────────────────────
   4. NAVBAR
   Adds .scrolled class for frosted glass effect on scroll.
───────────────────────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const update = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 48);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}


/* ─────────────────────────────────────────────────────────────────
   5. MOBILE MENU
   Hamburger icon morphs to X. Drawer slides in with CSS transition.
───────────────────────────────────────────────────────────────── */
function initMobileMenu() {
  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav-links');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close on link click
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !nav.contains(e.target)) {
      nav.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });
}


/* ─────────────────────────────────────────────────────────────────
   6. SMOOTH SCROLL
   Intercepts all in-page anchor clicks.
───────────────────────────────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id  = anchor.getAttribute('href');
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}


/* ─────────────────────────────────────────────────────────────────
   7. ACTIVE NAV LINK
   Uses IntersectionObserver to highlight the current section.
───────────────────────────────────────────────────────────────── */
function initActiveNavLink() {
  const navLinks = [...document.querySelectorAll('.nav-link:not(.nav-cta)')];
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = '#' + entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === id);
      });
    });
  }, {
    threshold:  0.4,
    rootMargin: '0px 0px -30% 0px',
  });

  sections.forEach(s => observer.observe(s));
}


/* ─────────────────────────────────────────────────────────────────
   8. SCROLL REVEAL
   Custom IntersectionObserver with directional variants:
   .reveal  → fade up
   .reveal-left  → fade from left
   .reveal-right → fade from right
   .d1–.d5 → stagger delays (via CSS)
───────────────────────────────────────────────────────────────── */
function initRevealAnimations() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('up');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold:  0.1,
    rootMargin: '0px 0px -40px 0px',
  });

  els.forEach(el => observer.observe(el));
}


/* ─────────────────────────────────────────────────────────────────
   9. CARD MOUSE-TRACKING GLOW
   Sets CSS custom properties --mx / --my to drive
   the radial-gradient spotlight from card::before pseudo.
───────────────────────────────────────────────────────────────── */
function initCardGlowEffect() {
  const cards = document.querySelectorAll('.card.glass, .card.elite-glass, .card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top)  + 'px');
      card.classList.add('glow-active');
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('glow-active');
    });
  });
}


/* ─────────────────────────────────────────────────────────────────
   10. TYPED.JS
   Rotating headline strings in the hero.
───────────────────────────────────────────────────────────────── */
function initTypedEffect() {
  if (typeof Typed === 'undefined') return;

  const el = document.getElementById('typed');
  if (!el) return;

  new Typed('#typed', {
    strings: [
      'Architecting Scalable Backend Ecosystems.',
      'Engineering Neural Networks for Real-World Impact.',
      'Bridging Business Logic with Intelligent Systems.',
      'Building Production-Grade AI Solutions.',
    ],
    typeSpeed:  48,
    backSpeed:  30,
    backDelay:  2400,
    startDelay: 600,
    loop:       true,
    cursorChar: '|',
    showCursor: true,
  });
}


/* ─────────────────────────────────────────────────────────────────
   11. PARTICLES.JS
   Subtle interactive particle field in the hero background.
───────────────────────────────────────────────────────────────── */
function initParticles() {
  if (typeof particlesJS === 'undefined') return;

  const container = document.getElementById('particles-js');
  if (!container) return;

  particlesJS('particles-js', {
    particles: {
      number: {
        value:   55,
        density: { enable: true, value_area: 1100 },
      },
      color: { value: ['#4f8eff', '#7c3aed', '#06d6a0'] },
      shape: { type: 'circle' },
      opacity: {
        value:  0.35,
        random: true,
        anim:   { enable: true, speed: 0.6, opacity_min: 0.1, sync: false },
      },
      size: {
        value:  2.5,
        random: true,
        anim:   { enable: false },
      },
      line_linked: {
        enable:   true,
        distance: 150,
        color:    '#4f8eff',
        opacity:  0.08,
        width:    1,
      },
      move: {
        enable:    true,
        speed:     1.2,
        direction: 'none',
        random:    true,
        straight:  false,
        out_mode:  'out',
        bounce:    false,
      },
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true,  mode: 'grab' },
        onclick:  { enable: false },
        resize:   true,
      },
      modes: {
        grab: {
          distance:    160,
          line_linked: { opacity: 0.32 },
        },
      },
    },
    retina_detect: true,
  });

  // Fade in canvas after init
  setTimeout(() => {
    const canvas = container.querySelector('canvas');
    if (canvas) container.classList.add('loaded');
  }, 120);
}


/* ─────────────────────────────────────────────────────────────────
   12. CERTIFICATE FILTERS
   Animated filter with staggered fade-in on match.
───────────────────────────────────────────────────────────────── */
function initCertificateFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards   = document.querySelectorAll('.cert-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      let visibleIndex = 0;

      cards.forEach(card => {
        const categories = (card.dataset.category || '').split(' ');
        const match      = filter === 'all' || categories.includes(filter);

        if (!match) {
          // Fade out and hide
          card.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
          card.style.opacity    = '0';
          card.style.transform  = 'scale(0.93) translateY(8px)';
          setTimeout(() => {
            card.classList.add('hidden');
            card.style.transform = '';
          }, 220);
        } else {
          // Show and fade in with stagger
          const delay = visibleIndex * 55;
          visibleIndex++;

          card.classList.remove('hidden');
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.96) translateY(10px)';

          requestAnimationFrame(() => {
            setTimeout(() => {
              card.style.transition = `opacity 0.38s ease ${delay}ms, transform 0.38s ease ${delay}ms`;
              card.style.opacity    = '1';
              card.style.transform  = 'scale(1) translateY(0)';
            }, 30);
          });
        }
      });
    });
  });
}


/* ─────────────────────────────────────────────────────────────────
   13. CERTIFICATES MODAL
   Opens a Google Drive iframe preview.
   Includes token-based timeout protection.
───────────────────────────────────────────────────────────────── */
function initCertificatesModal() {
  const cards      = document.querySelectorAll('.cert-card[data-file-id]');
  const modal      = document.getElementById('cert-modal');
  const iframe     = document.getElementById('cert-iframe');
  const spinner    = document.getElementById('cert-spinner');
  const errorBox   = document.getElementById('cert-error');
  const openBtn    = document.getElementById('cert-open');
  const fallbackBtn = document.getElementById('cert-open-fallback');
  const downloadBtn = document.getElementById('cert-download');
  const closeEls   = modal?.querySelectorAll('[data-close-modal]');

  if (!cards.length || !modal || !iframe || !spinner || !errorBox) return;

  let token = 0;
  let timeoutId;

  // ── Open ─────────────────────────────────────────────────────
  function openModal(fileId) {
    token += 1;
    const current = token;

    const viewUrl     = `https://drive.google.com/file/d/${fileId}/view`;
    const previewUrl  = `https://drive.google.com/file/d/${fileId}/preview`;
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;

    // Reset state
    spinner.classList.remove('hidden');
    errorBox.hidden = true;
    iframe.src = '';

    if (openBtn)     openBtn.href     = viewUrl;
    if (fallbackBtn) fallbackBtn.href  = viewUrl;
    if (downloadBtn) downloadBtn.href  = downloadUrl;

    // Load iframe
    requestAnimationFrame(() => { iframe.src = previewUrl; });

    // Show modal
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');

    // Timeout fallback
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      if (current !== token) return;
      spinner.classList.add('hidden');
      errorBox.hidden = false;
    }, 9000);
  }

  // ── Close ─────────────────────────────────────────────────────
  function closeModal() {
    token += 1;
    clearTimeout(timeoutId);
    iframe.src = '';
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
  }

  // ── iframe load ───────────────────────────────────────────────
  iframe.addEventListener('load', () => {
    spinner.classList.add('hidden');
    clearTimeout(timeoutId);
  });

  // ── Cert card triggers ────────────────────────────────────────
  cards.forEach(card => {
    const fileId = card.dataset.fileId;
    if (!fileId) return;

    card.setAttribute('role',     'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `View certificate: ${card.dataset.title || ''}`);

    card.addEventListener('click',   () => openModal(fileId));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(fileId);
      }
    });
  });

  // ── Close triggers ────────────────────────────────────────────
  closeEls?.forEach(el => el.addEventListener('click', closeModal));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}


/* ─────────────────────────────────────────────────────────────────
   14. CONTACT FORM
   Success animation on submit.
   Falls back to mailto: if no backend is configured.
───────────────────────────────────────────────────────────────── */
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name  = form.querySelector('[name="name"]')?.value.trim();
    const email = form.querySelector('[name="email"]')?.value.trim();
    const msg   = form.querySelector('[name="message"]')?.value.trim();

    if (!name || !email || !msg) {
      shakeForm(form);
      return;
    }

    const btn      = form.querySelector('button[type="submit"]');
    const original = btn.textContent;

    // Loading state
    btn.textContent = 'Sending...';
    btn.disabled    = true;

    // EmailJS Configuration - Replace with your actual IDs
    const serviceID = 'YOUR_SERVICE_ID';
    const templateID = 'YOUR_TEMPLATE_ID';

    const templateParams = {
        name: name,
        email: email,
        message: msg
    };

    if (typeof emailjs !== 'undefined') {
        emailjs.send(serviceID, templateID, templateParams)
          .then(() => {
            // Success state
            btn.textContent = '✓ Message Sent!';
            btn.style.background = 'linear-gradient(135deg, #06d6a0, #059669)';
            btn.style.boxShadow  = '0 4px 24px rgba(6, 214, 160, 0.4)';
            
            setTimeout(() => {
              btn.textContent      = original;
              btn.disabled         = false;
              btn.style.background = '';
              btn.style.boxShadow  = '';
              form.reset();
            }, 2500);
          }, (err) => {
            console.error('EmailJS Error:', err);
            btn.textContent = 'Error! Try Again.';
            shakeForm(form);
            setTimeout(() => {
              btn.textContent = original;
              btn.disabled    = false;
            }, 2500);
          });
    } else {
        // Local fallback simulation if EmailJS isn't configured yet
        console.warn('EmailJS not loaded. Simulated response.');
        setTimeout(() => {
          btn.textContent = '✓ Simulated Send!';
          btn.style.background = 'linear-gradient(135deg, #06d6a0, #059669)';
          btn.style.boxShadow  = '0 4px 24px rgba(6, 214, 160, 0.4)';
          setTimeout(() => {
              btn.textContent      = original;
              btn.disabled         = false;
              btn.style.background = '';
              btn.style.boxShadow  = '';
              form.reset();
          }, 2500);
        }, 1000);
    }
  });
}

function shakeForm(form) {
  form.style.transition = 'transform 0.07s';
  const shakes = [6, -6, 5, -5, 3, -3, 0];
  shakes.forEach((x, i) => {
    setTimeout(() => { form.style.transform = `translateX(${x}px)`; }, i * 60);
  });
}


/* ─────────────────────────────────────────────────────────────────
   15. COUNT-UP ANIMATION
   Animates [data-count] elements when they enter the viewport.
───────────────────────────────────────────────────────────────── */
function initCountUp() {
  const countEls = document.querySelectorAll('[data-count]');
  if (!countEls.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCount(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.6 });

  countEls.forEach(el => observer.observe(el));
}

function animateCount(el) {
  const target   = parseFloat(el.dataset.count);
  const suffix   = el.dataset.suffix || '+';
  const duration = 1400;
  const startTime = performance.now();

  function step(now) {
    const elapsed  = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out quart
    const eased    = 1 - Math.pow(1 - progress, 4);
    const current  = Math.round(target * eased);

    el.textContent = current + suffix;

    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}


/* ─────────────────────────────────────────────────────────────────
   16. SUBTLE PARALLAX
   Hero orbs drift slightly on scroll for depth.
   Kept very subtle (performance-friendly).
───────────────────────────────────────────────────────────────── */
function initSectionParallax() {
  const orbs = document.querySelectorAll('.hero-orb');
  if (!orbs.length) return;

  // Skip on mobile / reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(max-width: 760px)').matches) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      const y = window.scrollY;
      orbs.forEach((orb, i) => {
        const factor = i % 2 === 0 ? 0.08 : -0.06;
        orb.style.transform = `translateY(${y * factor}px)`;
      });
      ticking = false;
    });
  }, { passive: true });
}


/* ─────────────────────────────────────────────────────────────────
   17. FADE-UP LEGACY SUPPORT
   Keeps original .fade-up class working alongside new .reveal system.
───────────────────────────────────────────────────────────────── */
function initFadeUpOnScroll() {
  const elements = document.querySelectorAll('.fade-up');
  if (!elements.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold:  0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  elements.forEach(el => observer.observe(el));
}

// Run legacy fade-up support
initFadeUpOnScroll();


/* ─────────────────────────────────────────────────────────────────
   18. SKILL PILL TILT EFFECT
   Subtle 3D tilt on individual skill pills for tactile feel.
───────────────────────────────────────────────────────────────── */
(function initSkillTilt() {
  const pills = document.querySelectorAll('.skill-pill');

  pills.forEach(pill => {
    pill.addEventListener('mousemove', e => {
      const rect = pill.getBoundingClientRect();
      const x    = (e.clientX - rect.left) / rect.width  - 0.5;
      const y    = (e.clientY - rect.top)  / rect.height - 0.5;

      pill.style.transform = `
        perspective(200px)
        rotateX(${y * -10}deg)
        rotateY(${x * 10}deg)
        translateY(-3px)
      `;
    });

    pill.addEventListener('mouseleave', () => {
      pill.style.transform = '';
    });
  });
})();


/* ─────────────────────────────────────────────────────────────────
   19. PROJECT CARD — MAGNETIC LINK
   Project links subtly follow the cursor when hovering cards.
───────────────────────────────────────────────────────────────── */
(function initMagneticLinks() {
  const links = document.querySelectorAll('.project-link, .contact-link');

  links.forEach(link => {
    link.addEventListener('mousemove', e => {
      const rect  = link.getBoundingClientRect();
      const cx    = rect.left + rect.width  / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) * 0.25;
      const dy    = (e.clientY - cy) * 0.25;

      link.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    link.addEventListener('mouseleave', () => {
      link.style.transform = '';
    });
  });
})();


/* ─────────────────────────────────────────────────────────────────
   20. TERMINAL TYPEWRITER REPLAY
   Re-types terminal output lines when the about section scrolls in.
───────────────────────────────────────────────────────────────── */
(function initTerminalReplay() {
  const terminal = document.querySelector('.terminal-card');
  if (!terminal) return;

  let played = false;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || played) return;
      played = true;

      const successLines = terminal.querySelectorAll('.terminal-line.success, .terminal-line');
      successLines.forEach((line, i) => {
        line.style.opacity   = '0';
        line.style.transform = 'translateX(-6px)';
        line.style.transition = `opacity 0.3s ease ${i * 0.09}s, transform 0.3s ease ${i * 0.09}s`;

        requestAnimationFrame(() => {
          setTimeout(() => {
            line.style.opacity   = '1';
            line.style.transform = 'translateX(0)';
          }, 50);
        });
      });
    });
  }, { threshold: 0.5 });

  observer.observe(terminal);
})();


/* ─────────────────────────────────────────────────────────────────
   21. ACCESSIBLE FOCUS MANAGEMENT
   Ensures keyboard navigation works cleanly.
───────────────────────────────────────────────────────────────── */
(function initA11y() {
  // Remove focus ring on mouse, show on keyboard
  document.addEventListener('mousedown', () => {
    document.body.setAttribute('data-using-mouse', 'true');
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      document.body.removeAttribute('data-using-mouse');
    }
  });
})();


/* ─────────────────────────────────────────────────────────────────
   22. PERFORMANCE: INTERSECTION OBSERVER for images
   Lazy loads cert thumbnails when near viewport.
───────────────────────────────────────────────────────────────── */
(function initLazyImages() {
  if (!('IntersectionObserver' in window)) return;

  const images = document.querySelectorAll('img[loading="lazy"]');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      if (img.dataset.src) {
        img.src = img.dataset.src;
        delete img.dataset.src;
      }
      obs.unobserve(img);
    });
  }, { rootMargin: '200px 0px' });

  images.forEach(img => observer.observe(img));
})();


/* ─────────────────────────────────────────────────────────────────
   23. TRUST BAR — STAGGER REVEAL
   Staggers trust items on first scroll past them.
───────────────────────────────────────────────────────────────── */
(function initTrustBar() {
  const items = document.querySelectorAll('.trust-item');
  if (!items.length) return;

  items.forEach((item, i) => {
    item.style.opacity   = '0';
    item.style.transform = 'translateY(14px)';
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      items.forEach((item, i) => {
        setTimeout(() => {
          item.style.transition = `opacity 0.55s ease, transform 0.55s ease`;
          item.style.opacity    = '1';
          item.style.transform  = 'translateY(0)';
        }, i * 100);
      });
      observer.disconnect();
    });
  }, { threshold: 0.4 });

  const bar = document.querySelector('.trust-bar');
  if (bar) observer.observe(bar);
})();

/* ─────────────────────────────────────────────────────────────────
   24. MATRIX SECRET MODE
   Type "matrix" on the keyboard to toggle Matrix theme.
───────────────────────────────────────────────────────────────── */
(function initMatrixMode() {
  let secretBuffer = '';
  const secretCode = 'matrix';
  
  window.addEventListener('keydown', e => {
    // Only capture letters
    if (e.key.length !== 1 || !e.key.match(/[a-zA-Z]/)) {
      if (e.key !== 'Shift' && e.key !== 'Control' && e.key !== 'Alt') {
          secretBuffer = '';
      }
      return;
    }
    
    secretBuffer += e.key.toLowerCase();
    
    if (secretBuffer.length > secretCode.length) {
      secretBuffer = secretBuffer.slice(-secretCode.length);
    }
    
    if (secretBuffer === secretCode) {
      document.body.classList.toggle('matrix-mode');
      secretBuffer = '';
    }
  });
})();
