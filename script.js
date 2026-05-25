// **************************
// Namn: Giuliana Rivera
// Skola: Ehrensvärska Gymnasiet 
// Klass: TE3A
// e-mail: giulianabelen.riverarecinos.e@skola.karlskrona.se
// Version: 1.0
// Dokument namn: script.js
// Senaste updateringen:2026-05-25
// **************************

// DROPDOWN MENY
const dropbtn = document.querySelector('.dropbtn');
const dropMenu = document.querySelector('.dropdown-menu');
dropbtn.addEventListener('click', (e) => { e.stopPropagation(); dropMenu.classList.toggle('open'); });
document.addEventListener('click', () => dropMenu.classList.remove('open'));

// HAMBURGARE MENY
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');
hamburger.addEventListener('click', () => {
  nav.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// BILDCARRUSELL
const track = document.getElementById('heroTrack');
if (track) {
  const dots = document.querySelectorAll('.dot');
  const total = 3;
  let current = 0;
  let autoTimer;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  document.querySelector('.hero-next').addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  document.querySelector('.hero-prev').addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetAuto(); }));

  function startAuto() { autoTimer = setInterval(() => goTo(current + 1), 5000); }
  function resetAuto() { clearInterval(autoTimer); startAuto(); }
  startAuto();
}

// HOVER PÅ PORDUKTKORT
document.querySelectorAll('.hover-img').forEach(img => {
  const original = img.src;
  const hover = img.dataset.hover;
  if (!hover) return;
  const preload = new Image();
  preload.src = hover;
  img.addEventListener('mouseenter', () => { img.src = hover; });
  img.addEventListener('mouseleave', () => { img.src = original; });
});



