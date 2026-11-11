(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- marquee close ---- */
  const marquee = $('#marquee');
  $('#marqueeClose').addEventListener('click', () => {
    marquee.classList.add('is-hidden');
    document.body.classList.add('no-bar');
  });

  /* ---- greet visitor ---- */
  const hour = new Date().getHours();
  const greet = hour < 5 ? 'night owl' : hour < 12 ? 'early riser' : hour < 18 ? 'stranger' : 'night owl';
  $('.hero__name').textContent = `{{ ${greet} }}`;

  /* ---- header visibility ---- */
  const header = $('#header');
  const hero = $('.hero');
  const onHeader = () => header.classList.toggle('is-visible', window.scrollY > hero.offsetHeight * 0.6);

  /* ---- menu ---- */
  const burger = $('#burger');
  const menu = $('#menu');
  const setMenu = (open) => {
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---- reveal ---- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.18 });
  $$('.reveal, .quote').forEach(el => io.observe(el));

  /* ---- skills blur by distance from viewport centre ---- */
  const skills = $$('#skills li');
  const cards = $$('.card');

  const tick = () => {
    onHeader();
    const vh = window.innerHeight;
    const mid = vh / 2;

    let best = null, bestD = Infinity;
    skills.forEach(li => {
      const r = li.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - mid);
      const n = Math.min(d / (vh * 0.5), 1);
      li.style.filter = reduced ? '' : `blur(${(n * 8).toFixed(2)}px)`;
      li.style.opacity = (1 - n * 0.75).toFixed(2);
      if (d < bestD) { bestD = d; best = li; }
    });
    skills.forEach(li => li.classList.toggle('is-center', li === best && bestD < 80));

    if (!reduced) {
      cards.forEach(c => {
        const r = c.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const speed = parseFloat(c.dataset.speed || 0);
        c.style.setProperty('--py', `${((r.top + r.height / 2 - mid) * speed).toFixed(1)}px`);
      });
    }
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { tick(); ticking = false; });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  tick();

  /* ---- card tilt on pointer ---- */
  if (!reduced && window.matchMedia('(hover: hover)').matches) {
    cards.forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `translateY(var(--py,0px)) rotate(var(--r)) perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }
})();
