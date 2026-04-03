/**
 * Aman Kumar Portfolio — script.js
 * Handles: navbar scroll, mobile menu, scroll-reveal, active nav, contact form
 */

/* ══════════════════════════════════════
   1. NAVBAR — scroll shrink + active links
══════════════════════════════════════ */
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelectorAll('.nav-link');
const sections  = document.querySelectorAll('section[id]');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-links');

/* Shrink navbar on scroll */
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  highlightActiveNav();
});

/* Highlight the nav link that matches the visible section */
function highlightActiveNav() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

/* ══════════════════════════════════════
   2. MOBILE MENU
══════════════════════════════════════ */
hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  navMenu.classList.toggle('open', open);
  // Prevent body scroll when menu is open
  document.body.style.overflow = open ? 'hidden' : '';
});

/* Close menu when a link is tapped */
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ══════════════════════════════════════
   3. SCROLL-REVEAL
   Adds class "reveal" to key elements then
   uses IntersectionObserver to trigger "visible"
══════════════════════════════════════ */
const revealTargets = [
  '.skill-card',
  '.timeline-item',
  '.project-card',
  '.edu-card',
  '.contact-item',
  '.cert-card',
  '.about-grid',
  '.section-header',
  '.contact-form',
];

/* Mark elements for reveal */
revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    // Staggered delay for sibling elements
    el.style.transitionDelay = `${i * 0.07}s`;
  });
});

/* Observer callback */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // animate once
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ══════════════════════════════════════
   4. SMOOTH HOVER TILT on glass cards
   (subtle 3-D depth on desktop only)
══════════════════════════════════════ */
const tiltCards = document.querySelectorAll('.glass-card');

if (window.matchMedia('(hover: hover)').matches) {
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const centerX = rect.left + rect.width  / 2;
      const centerY = rect.top  + rect.height / 2;
      const deltaX  = (e.clientX - centerX) / (rect.width  / 2);
      const deltaY  = (e.clientY - centerY) / (rect.height / 2);
      const rotX    = -deltaY * 4; // max 4°
      const rotY    =  deltaX * 4;
      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ══════════════════════════════════════
   5. CONTACT FORM — basic validation & feedback
══════════════════════════════════════ */
const form       = document.getElementById('contact-form');
const submitBtn  = document.getElementById('submit-btn');
const formNote   = document.getElementById('form-note');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    /* Basic validation */
    if (!name || !email || !message) {
      showNote('Please fill in all fields.', '#e03131');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showNote('Please enter a valid email address.', '#e03131');
      return;
    }

    /* Simulate sending (replace with a real backend / EmailJS etc.) */
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    await new Promise(r => setTimeout(r, 1400)); // simulate network

    showNote('✓ Message sent! Aman will get back to you soon.', '#0ca678');
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
  });
}

function showNote(text, color) {
  formNote.textContent = text;
  formNote.style.color = color;
  setTimeout(() => { formNote.textContent = ''; }, 5000);
}

/* ══════════════════════════════════════
   6. ANIMATED SKILL TAGS — random float
   (subtle CSS animation on hover)
══════════════════════════════════════ */
document.querySelectorAll('.skill-tags span').forEach(tag => {
  tag.addEventListener('click', () => {
    tag.style.transform = 'scale(1.15) translateY(-3px)';
    setTimeout(() => { tag.style.transform = ''; }, 250);
  });
});

/* ══════════════════════════════════════
   7. CURSOR GLOW (desktop only)
   Light radial glow that follows cursor for
   extra "liquid glass" depth
══════════════════════════════════════ */
if (window.matchMedia('(hover: hover) and (min-width: 768px)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 340px;
    height: 340px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    background: radial-gradient(circle, rgba(116,143,252,0.10) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: left 0.12s ease, top 0.12s ease;
    will-change: left, top;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

/* ══════════════════════════════════════
   8. HERO TAG — typing shimmer effect
   Adds a subtle shimmer to the "Available" chip
══════════════════════════════════════ */
const heroTag = document.querySelector('.hero-tag');
if (heroTag) {
  heroTag.style.cssText += `
    background: linear-gradient(90deg,
      rgba(255,255,255,0.7) 0%,
      rgba(116,143,252,0.2) 50%,
      rgba(255,255,255,0.7) 100%);
    background-size: 200% 100%;
    animation: shimmer 3s linear infinite;
  `;

  const styleTag = document.createElement('style');
  styleTag.textContent = `
    @keyframes shimmer {
      0%   { background-position: 200% center; }
      100% { background-position: -200% center; }
    }
  `;
  document.head.appendChild(styleTag);
}

/* ══════════════════════════════════════
   9. STAT COUNTER — animate numbers on scroll
══════════════════════════════════════ */
function animateCounter(el, target, duration = 1500) {
  let start    = 0;
  const step   = target / (duration / 16);
  const suffix = el.textContent.replace(/[\d]/g, ''); // e.g. "+"

  const tick = () => {
    start += step;
    if (start < target) {
      el.textContent = Math.floor(start) + suffix;
      requestAnimationFrame(tick);
    } else {
      el.textContent = target + suffix;
    }
  };
  tick();
}

const statNums = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const raw = el.textContent;
      const num = parseInt(raw.replace(/\D/g, ''), 10);
      if (!isNaN(num)) animateCounter(el, num);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => counterObserver.observe(el));

/* ══════════════════════════════════════
   10. INIT — run highlight on page load
══════════════════════════════════════ */
highlightActiveNav();