/* ============================================================
   UN DEV LANDAIS — script.js
   Scroll animations, nav behavior, burger menu, contact form
   ============================================================ */

/* ── Scroll: header styling ─────────────────────────────────── */
const header = document.getElementById('header');

function handleScroll() {
  header.classList.toggle('scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

/* ── Burger menu ─────────────────────────────────────────────── */
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  burger.classList.toggle('active', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ── Reveal on scroll (IntersectionObserver) ─────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Smooth scroll for anchor links ─────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h'), 10) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── Contact form ────────────────────────────────────────────── */
const form       = document.getElementById('contactForm');
const submitBtn  = document.getElementById('submitBtn');
const btnText    = submitBtn.querySelector('.btn__text');
const btnLoading = submitBtn.querySelector('.btn__loading');
const successMsg = document.getElementById('formSuccess');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(input, hasError) {
  input.classList.toggle('error', hasError);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name    = form.elements['name'];
  const email   = form.elements['email'];
  const message = form.elements['message'];

  let valid = true;
  setError(name,    !name.value.trim());
  setError(email,   !validateEmail(email.value));
  setError(message, !message.value.trim());
  if (!name.value.trim() || !validateEmail(email.value) || !message.value.trim()) {
    valid = false;
  }
  if (!valid) return;

  btnText.hidden    = true;
  btnLoading.hidden = false;
  submitBtn.disabled = true;

  /* Replace with a real API endpoint (Formspree, Resend, etc.) */
  await new Promise(r => setTimeout(r, 1400));

  btnText.hidden    = false;
  btnLoading.hidden = true;
  submitBtn.disabled = false;

  successMsg.hidden = false;
  form.reset();

  setTimeout(() => { successMsg.hidden = true; }, 6000);
});

/* Clear error state on input */
['name', 'email', 'message'].forEach(name => {
  form.elements[name]?.addEventListener('input', e => {
    setError(e.target, false);
  });
});

/* ── Active nav link on scroll ───────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav__links .nav__link');

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(item => {
          item.classList.toggle(
            'active',
            item.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { threshold: 0.45 }
);

sections.forEach(s => activeObserver.observe(s));
