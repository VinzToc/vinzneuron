/* vinz.js — comportements communs (menu, apparition au défilement, utilitaires) */
(function () {
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const burger = document.querySelector('.burger'), menu = document.querySelector('.nav ul');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const o = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', o); burger.textContent = o ? '✕' : '☰';
    });
    menu.addEventListener('click', e => { if (e.target.closest('a')) { menu.classList.remove('open'); burger.textContent = '☰'; burger.setAttribute('aria-expanded', false); } });
  }

  window.VZ = {
    esc: s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    norm: s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''),
    grad: c => { const p = String(c || '#ff6b1a,#e04e00').split(','); return `linear-gradient(135deg,${p[0]},${p[1] || p[0]})`; },
    reveal(root = document) {
      const els = root.querySelectorAll('.rv:not(.in)');
      if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
      els.forEach(e => io.observe(e));
    }
  };
  VZ.reveal();
  document.querySelectorAll('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
})();
