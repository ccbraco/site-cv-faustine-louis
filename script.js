// Site de Faustine Louis — JavaScript sans dépendance
{
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Technologies (modifiez cette liste pour en ajouter) ---------- */
  const CLAUDE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l1.6 6.1L19.1 5l-3.1 5.5L22 12l-6 1.5 3.1 5.5-5.5-3.1L12 22l-1.6-6.1L4.9 19l3.1-5.5L2 12l6-1.5L4.9 5l5.5 3.1z"/></svg>';
  const TECHS = [
    { n: 'Claude', c: 'analyse', d: 'IA générative : analyse, rédaction, prototypage', icon: 'claude', feature: true },
    { n: 'Jira', c: 'analyse', d: 'Suivi agile des user stories', img: 'jira' },
    { n: 'Java / Java EE', c: 'back', d: 'Apside, assurance santé', img: 'java' },
    { n: 'Spring Boot', c: 'back', d: 'Application de souscription', img: 'spring' },
    { n: 'PHP', c: 'back', d: 'CESR, Meetup Sciences & Co', img: 'php' },
    { n: 'Symfony', c: 'back', d: 'Formation CEFIM', img: 'symfony' },
    { n: 'Angular', c: 'front', d: 'Apside, fullstack', img: 'angular' },
    { n: 'AngularJS', c: 'front', d: 'Maintenance applicative', img: 'angularjs' },
    { n: 'React / React Native', c: 'front', d: 'House System', img: 'react' },
    { n: 'JavaScript', c: 'front', d: 'Web et ce site', img: 'javascript' },
    { n: 'HTML / CSS', c: 'front', d: 'Intégration, responsive', img: 'html5' },
    { n: 'SQL · MySQL', c: 'data', d: 'Requêtes, scripts de données', img: 'mysql' },
    { n: 'PostgreSQL', c: 'data', d: 'Bases relationnelles', img: 'postgresql' },
    { n: 'Python', c: 'data', d: 'Scripts et analyse', img: 'python' },
    { n: 'Git', c: 'outils', d: 'Versionnement, GitHub', img: 'git' },
    { n: 'Godot', c: 'outils', d: 'Hackathon Renaissance', img: 'godot' },
  ];
  const esc = s => s.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const list = document.getElementById('techs');
  list.innerHTML = TECHS.map(t => `
    <li class="tech${t.feature ? ' tech--feature' : ''}" data-c="${t.c}">
      <span class="tech__logo${t.icon ? ' tech__logo--claude' : ''}">${t.icon ? CLAUDE : `<img src="assets/tech/${t.img}.svg" alt="" loading="lazy">`}</span>
      <span><b>${esc(t.n)}</b><small>${esc(t.d)}</small></span>
    </li>`).join('');
  const techCount = document.querySelector('[data-count="16"]');
  if (techCount) techCount.dataset.count = TECHS.length;

  /* ---------- Thème clair / sombre ---------- */
  const current = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = current();
  document.querySelector('.theme').addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* stockage indisponible */ }
  });

  /* ---------- Menu mobile ---------- */
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  const closeMenu = () => { burger.setAttribute('aria-expanded', 'false'); menu.classList.remove('is-open'); };
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('is-open', !open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* ---------- Barre de navigation ---------- */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Apparition au défilement + lien actif ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); revealObs.unobserve(e.target); }
    }), { threshold: 0.1 });
    reveals.forEach(el => revealObs.observe(el));

    const links = [...menu.querySelectorAll('a[href^="#"]')];
    const spyObs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) links.forEach(l => l.classList.toggle('is-current', l.hash === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => spyObs.observe(s));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Compteurs ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const runCount = el => {
    const target = +el.dataset.count;
    if (reduced) { el.textContent = target; return; }
    const start = performance.now(), dur = 1300;
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const countObs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { runCount(e.target); countObs.unobserve(e.target); }
    }), { threshold: 0.5 });
    counters.forEach(c => countObs.observe(c));
  } else counters.forEach(runCount);

  /* ---------- Filtres (parcours et technologies) ---------- */
  const setupFilter = (attr, items, key) => {
    const chips = document.querySelectorAll(`[${attr}]`);
    chips.forEach(chip => chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.toggle('is-on', c === chip));
      const f = chip.getAttribute(attr);
      document.querySelectorAll(items).forEach(it => it.classList.toggle('is-hidden', f !== 'all' && it.dataset[key] !== f));
    }));
  };
  setupFilter('data-filter', '.tl__item', 'cat');
  setupFilter('data-tech', '.tech', 'c');

  /* ---------- Copier l'e-mail ---------- */
  document.querySelectorAll('.copy').forEach(btn => btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = 'Copié !'; }
    catch (e) { btn.textContent = 'Sélectionnez l\'adresse'; }
    setTimeout(() => (btn.textContent = 'Copier'), 2000);
  }));

  /* ---------- Mentions légales ---------- */
  document.querySelectorAll('[data-open]').forEach(btn => btn.addEventListener('click', () => {
    const d = document.getElementById(btn.dataset.open);
    if (d && d.showModal) d.showModal();
  }));
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Fond animé : virus et insectes qui dérivent ---------- */
  const canvas = document.querySelector('.cells');
  const ctx = canvas.getContext('2d');
  let shapes = [], w = 0, h = 0, raf = 0;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(14, w / 90));
    shapes = Array.from({ length: n }, (_, i) => ({
      x: Math.random() * w * .6, y: Math.random() * h,
      r: 6 + Math.random() * 14, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
      rot: Math.random() * 6, vr: (Math.random() - .5) * .004, kind: i % 3,
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#ff7424'; ctx.fillStyle = '#ff7424'; ctx.lineWidth = 1.3; ctx.globalAlpha = .35;
    shapes.forEach(s => {
      ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot);
      if (s.kind === 0) {                          // virus
        ctx.beginPath(); ctx.arc(0, 0, s.r, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 10; i++) {
          const a = i / 10 * Math.PI * 2;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * s.r, Math.sin(a) * s.r);
          ctx.lineTo(Math.cos(a) * (s.r + 5), Math.sin(a) * (s.r + 5)); ctx.stroke();
          ctx.beginPath(); ctx.arc(Math.cos(a) * (s.r + 5), Math.sin(a) * (s.r + 5), 1.5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (s.kind === 1) {                   // petit insecte
        ctx.beginPath(); ctx.ellipse(0, 0, s.r * .55, s.r * .9, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -s.r * .9); ctx.lineTo(0, s.r * .9); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -s.r * 1.15, s.r * .28, 0, Math.PI * 2); ctx.stroke();
        for (const y of [-.3, .1, .5]) {
          ctx.beginPath(); ctx.moveTo(-s.r * .55, s.r * y); ctx.lineTo(-s.r, s.r * (y + .25)); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(s.r * .55, s.r * y); ctx.lineTo(s.r, s.r * (y + .25)); ctx.stroke();
        }
      } else {                                     // balise de code
        ctx.font = `600 ${Math.round(s.r * 1.4)}px Poppins, sans-serif`;
        ctx.fillText('</>', -s.r, s.r * .4);
      }
      ctx.restore();
      s.x += s.vx; s.y += s.vy; s.rot += s.vr;
      if (s.x < -30) s.x = w * .6; if (s.x > w * .6 + 30) s.x = -30;
      if (s.y < -30) s.y = h + 30; if (s.y > h + 30) s.y = -30;
    });
    if (!reduced) raf = requestAnimationFrame(draw);
  };
  resize(); draw();
  addEventListener('resize', () => { cancelAnimationFrame(raf); resize(); draw(); });
}
