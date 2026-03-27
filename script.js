/* ============================================================
   PHARAOH PORTFOLIO — script.js
   ============================================================ */

/* ===========================
   NAVBAR — Scroll Effect
=========================== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  updateActiveLink();
});

/* ===========================
   NAVBAR — Active Link on Scroll
=========================== */
function updateActiveLink() {
  const sections = ['about', 'skills', 'projects', 'experience', 'contact'];
  const scrollPos = window.scrollY + 100;

  sections.forEach(id => {
    const sec  = document.getElementById(id);
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!sec || !link) return;

    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

/* ===========================
   HAMBURGER — Mobile Menu
=========================== */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

/* ===========================
   SCROLL REVEAL — IntersectionObserver
=========================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add('visible');

    // Animate skill bar if inside this element
    const bar = entry.target.querySelector('.skill-bar');
    if (bar) {
      setTimeout(() => {
        bar.style.width = bar.dataset.width + '%';
      }, 200);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ===========================
   CONTACT FORM — Submit Handler
=========================== */
function handleSubmit(e) {
  e.preventDefault();

  const btn  = document.getElementById('sendBtn');
  const text = document.getElementById('sendText');

  btn.disabled = true;
  text.textContent = 'Sending... ⏳';

  // Simulate sending (replace with real fetch/axios call)
  setTimeout(() => {
    text.textContent = 'Message Sent! 𓂀 ✓';
    btn.style.background  = 'rgba(201,168,76,0.15)';
    btn.style.borderColor = '#C9A84C';
    btn.style.color       = '#C9A84C';

    // Reset after 3s
    setTimeout(() => {
      text.textContent  = 'Send Message 𓂀';
      btn.disabled      = false;
      btn.style.background  = '';
      btn.style.borderColor = '';
      btn.style.color       = '';
      e.target.reset();
    }, 3000);
  }, 1500);
}

/* ===========================
   SMOOTH SCROLL — All Anchor Links
=========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
