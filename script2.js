/* =========================================================
   NAVIGATION — scroll effect + active link + hamburger
   ========================================================= */
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const resumeBtn = document.getElementById('resume-btn');
const allNavLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
const sections = document.querySelectorAll('section[id]');

// Scroll effect on nav
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  updateActiveLink();
});

// Active link highlight
function updateActiveLink() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  allNavLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// Resume button — replace href with your actual resume URL
resumeBtn.addEventListener('click', (e) => {
  e.preventDefault();
  // Replace with your resume PDF URL, e.g.:
  window.open('https://drive.google.com/uc?export=download&id=1PgF6R_HWdkcKDChzLYGSZBGtyV9SmR09', '_blank');
//   alert('Resume download: replace this with your actual resume PDF link in script.js');
});

/* =========================================================
   SCROLL REVEAL — IntersectionObserver
   ========================================================= */
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // animate once only
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => observer.observe(el));

/* =========================================================
   SMOOTH SCROLL — for all anchor links
   ========================================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =========================================================
   CONTACT FORM — simple client-side handler
   ========================================================= */
const contactForm = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formMsg.textContent = 'Please fill in all fields.';
    formMsg.style.color = '#ff6b6b';
    return;
  }

  // ── Replace this block with your actual form submission (Formspree, EmailJS, etc.) ──
  // Example Formspree: fetch('https://formspree.io/f/YOUR_ID', { method:'POST', body: new FormData(contactForm) })

  // Simulate success
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';

  setTimeout(() => {
    formMsg.textContent = '✓ Message sent! I\'ll get back to you soon.';
    formMsg.style.color = '#00D4AA';
    contactForm.reset();
    btn.disabled = false;
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message`;
    setTimeout(() => { formMsg.textContent = ''; }, 5000);
  }, 1200);
});

/* =========================================================
   TYPING CURSOR EFFECT on hero title (subtle blink)
   ========================================================= */
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  heroTitle.insertAdjacentHTML('beforeend', '<span class="cursor">|</span>');
  const cursor = heroTitle.querySelector('.cursor');
  Object.assign(cursor.style, {
    display: 'inline-block',
    marginLeft: '3px',
    color: 'var(--accent)',
    animation: 'blink 1.1s step-end infinite'
  });
  // Inject keyframe
  const style = document.createElement('style');
  style.textContent = `@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`;
  document.head.appendChild(style);
}

/* =========================================================
   PROJECT CARDS — tilt on mouse move (desktop only)
   ========================================================= */
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-6px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* =========================================================
   TYPEWRITER — hero role cycling
   ========================================================= */
(function () {
  const roles = [ 'Python Full Stack Developer', 'Backend Developer', 'Frontend Developer'];
  const el = document.getElementById('tw-role');
  if (!el) return;
  let ri = 0;

  function type(txt, i, cb) {
    el.textContent = txt.slice(0, i);
    if (i <= txt.length) setTimeout(() => type(txt, i + 1, cb), 80);
    else setTimeout(cb, 1500);
  }

  function erase(txt, i, cb) {
    el.textContent = txt.slice(0, i);
    if (i >= 0) setTimeout(() => erase(txt, i - 1, cb), 40);
    else setTimeout(cb, 300);
  }

  function cycle() {
    const r = roles[ri];
    type(r, 0, () => erase(r, r.length, () => {
      ri = (ri + 1) % roles.length;
      cycle();
    }));
  }

  cycle();
})();

/* =========================================================
   INIT
   ========================================================= */
updateActiveLink();