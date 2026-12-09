const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- ciel étoilé ---- */
const field = document.getElementById('stars');
for (let i = 0; i < 120; i++) {
  const s = document.createElement('span');
  s.style.left = Math.random() * 100 + 'vw';
  s.style.top = Math.random() * 100 + '%';
  s.style.animationDelay = (Math.random() * 4) + 's';
  s.style.width = s.style.height = (Math.random() * 1.5 + 1) + 'px';
  // comme sur les photos de l'Iris : surtout des étoiles blanches, quelques bleues et quelques orangées
  const tint = Math.random();
  if (tint < 0.22) s.style.background = '#ffb98a';
  else if (tint < 0.42) s.style.background = '#bcd9ff';
  field.appendChild(s);
}

/* ---- étoiles filantes aléatoires (entre 4 s et 14 s) ---- */
function spawnShootingStar() {
  const star = document.createElement('div');
  star.className = 'shooting-star';
  star.style.left = (30 + Math.random() * 70) + 'vw';
  star.style.top = (Math.random() * 35) + 'vh';
  document.body.appendChild(star);
  star.addEventListener('animationend', () => star.remove());
}
function scheduleNextShootingStar() {
  setTimeout(() => {
    spawnShootingStar();
    scheduleNextShootingStar();
  }, 4000 + Math.random() * 10000);
}
if (!reduceMotion) scheduleNextShootingStar();

/* ---- barre de nav : bordure au scroll + lien actif ---- */
const nav = document.querySelector('.nav');
const navLinks = [...document.querySelectorAll('.nav nav a')];
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));

function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 10);
  let current = null;
  sections.forEach((sec, i) => {
    if (sec && sec.getBoundingClientRect().top < window.innerHeight * 0.4) current = i;
  });
  navLinks.forEach((a, i) => a.classList.toggle('active', i === current));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---- apparition des sections ---- */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ---- année du footer ---- */
document.getElementById('year').textContent = new Date().getFullYear();
