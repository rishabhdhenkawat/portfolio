/* ===================================================
   RISHABH DHENKAWAT — PORTFOLIO · main.js
=================================================== */

/* ── Navbar scroll state ─────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Mobile menu ─────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('nav-mobile');

hamburger.addEventListener('click', () => {
  navMobile.classList.toggle('open');
});

navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navMobile.classList.remove('open'));
});

/* ── Typing effect ───────────────────────────── */
const roles = [
  'Senior Generative AI Engineer',
  'LLM Infrastructure Engineer',
  'Multimodal AI Architect',
  'Edge AI Systems Engineer',
  'RAG Pipeline Specialist',
];

const typedEl = document.getElementById('typed');
let roleIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typingTimeout;

function typeLoop() {
  const current = roles[roleIdx];

  if (isDeleting) {
    charIdx--;
    typedEl.textContent = current.slice(0, charIdx);
    typingTimeout = setTimeout(typeLoop, 45);
  } else {
    charIdx++;
    typedEl.textContent = current.slice(0, charIdx);

    if (charIdx === current.length) {
      isDeleting = true;
      typingTimeout = setTimeout(typeLoop, 2200);
      return;
    }
    typingTimeout = setTimeout(typeLoop, 68);
  }

  if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    typingTimeout = setTimeout(typeLoop, 350);
  }
}

typeLoop();

/* ── Reveal on scroll ────────────────────────── */
const revealEls = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings
      const parent = entry.target.parentElement;
      const siblings = [...parent.querySelectorAll('[data-reveal]')];
      const idx = siblings.indexOf(entry.target);
      const delay = Math.min(idx * 80, 400);

      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.08,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

/* ── Canvas background (neural network) ─────── */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let W, H, nodes, animFrame;

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', () => { resizeCanvas(); initNodes(); }, { passive: true });

const NODE_COUNT = Math.min(70, Math.floor((window.innerWidth * window.innerHeight) / 18000));
const CONNECTION_DIST = 150;
const PULSE_SPEED = 0.003;

function initNodes() {
  nodes = Array.from({ length: NODE_COUNT }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    r: Math.random() * 1.5 + 0.8,
    pulse: Math.random() * Math.PI * 2,
  }));
}

initNodes();

let mouseX = W / 2, mouseY = H / 2;
window.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
}, { passive: true });

function drawFrame(t) {
  ctx.clearRect(0, 0, W, H);

  // Update positions
  nodes.forEach(n => {
    n.x += n.vx;
    n.y += n.vy;
    n.pulse += PULSE_SPEED;

    if (n.x < 0 || n.x > W) n.vx *= -1;
    if (n.y < 0 || n.y > H) n.vy *= -1;
  });

  // Draw connections
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < CONNECTION_DIST) {
        const alpha = (1 - dist / CONNECTION_DIST) * 0.18;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }

    // Mouse interaction
    const mdx = nodes[i].x - mouseX, mdy = nodes[i].y - mouseY;
    const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
    if (mDist < 180) {
      const alpha = (1 - mDist / 180) * 0.35;
      ctx.beginPath();
      ctx.moveTo(nodes[i].x, nodes[i].y);
      ctx.lineTo(mouseX, mouseY);
      ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
  }

  // Draw nodes
  nodes.forEach(n => {
    const glow = (Math.sin(n.pulse) + 1) / 2;
    const alpha = 0.35 + glow * 0.45;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 212, 255, ${alpha})`;
    ctx.fill();
  });

  animFrame = requestAnimationFrame(drawFrame);
}

drawFrame(0);

/* ── Active nav link on scroll ───────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.style.color = 'var(--cyan)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ── Smooth counter animation ────────────────── */
function animateCounter(el, from, to, suffix = '', duration = 1200) {
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(from + (to - from) * eased);
    el.textContent = val + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ── Metric cards on hero ─────────────────────── */
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(n => {
        const txt = n.textContent;
        if (txt.includes('50')) {
          const plus = n.querySelector('.stat-plus');
          n.textContent = '0';
          if (plus) n.appendChild(plus);
          animateCounter(n.firstChild || n, 0, 50, '', 1000);
          n.appendChild(plus || document.createTextNode('+'));
        }
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statObserver.observe(heroStats);

/* ── System card parallax tilt ───────────────── */
document.querySelectorAll('.system-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `translateY(-4px) rotateX(${-dy * 3}deg) rotateY(${dx * 3}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── Terminal card shimmer on hover ─────────── */
const termCard = document.querySelector('.terminal-card');
if (termCard) {
  termCard.addEventListener('mousemove', (e) => {
    const rect = termCard.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    termCard.style.setProperty('--mx', `${x}%`);
    termCard.style.setProperty('--my', `${y}%`);
  });
}

/* ── Section background subtle gradient ──────── */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  const progress = scrollY / maxScroll;

  // Subtle hue shift on bg-canvas opacity
  if (canvas) {
    canvas.style.opacity = Math.max(0.25, 0.45 - progress * 0.15);
  }
}, { passive: true });

/* ── Keyboard navigation ─────────────────────── */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMobile.classList.contains('open')) {
    navMobile.classList.remove('open');
  }
});
