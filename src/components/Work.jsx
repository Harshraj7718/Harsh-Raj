import { useRef } from 'react';
import { gsap, useGSAP, isTouch } from '../gsap.js';
import { projects } from '../data.js';

function Card({ p }) {
  const ref = useRef(null);

  // 3D tilt + glare that follows the pointer
  const move = (e) => {
    if (isTouch()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    gsap.to(el.querySelector('.card__tilt'), { rotateY: (x - 0.5) * 18, rotateX: (0.5 - y) * 18, duration: 0.5, ease: 'power3.out' });
    gsap.to(el.querySelector('.card__name'), { x: (x - 0.5) * 18, y: (y - 0.5) * 10, duration: 0.6, ease: 'power3.out' });
    gsap.to(el.querySelector('.card__stamp'), { x: (x - 0.5) * -20, y: (y - 0.5) * -14, rotate: -14 + (x - 0.5) * 16, duration: 0.6, ease: 'power3.out' });
    el.style.setProperty('--gx', `${x * 100}%`);
    el.style.setProperty('--gy', `${y * 100}%`);
  };
  const leave = () => {
    const el = ref.current;
    gsap.to(el.querySelector('.card__tilt'), { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' });
    gsap.to(el.querySelector('.card__name'), { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' });
    gsap.to(el.querySelector('.card__stamp'), { x: 0, y: 0, rotate: -14, duration: 0.9, ease: 'elastic.out(1, 0.4)' });
  };

  const external = p.href.startsWith('http');
  return (
    <a
      ref={ref}
      className={`card card--${p.tone}`}
      href={p.href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener' : undefined}
      data-cursor={external ? 'OPEN ↗' : 'READ'}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      <div className="card__tilt">
        <span className="card__glare" aria-hidden="true" />
        <span className="card__stamp mono" aria-hidden="true">{p.status}</span>

        <header className="card__head mono">
          <span>N° {p.n}</span>
          <span className="card__dot" aria-hidden="true" />
          <span>{p.kind}</span>
        </header>

        <div className="card__title">
          <h3 className="card__name">{p.name.map((l) => <span key={l}>{l}</span>)}</h3>
          <p className="card__sub serif">{p.sub}</p>
        </div>

        <p className="card__note">{p.note}</p>

        <div className="card__stat">
          <b className="serif">{p.stat}</b>
          <span className="mono">{p.statLabel}</span>
        </div>

        <div className="card__perf" aria-hidden="true" />

        <footer className="card__stub">
          <ul className="card__tags mono">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <span className="card__go" aria-hidden="true">↗</span>
        </footer>
      </div>
    </a>
  );
}

export default function Work() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // desktop: the title sits pinned (CSS sticky) while the cards fly up over it
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".card", root.current).forEach((card, i) => {
        const speed = [1.2, 0.7, 1][i % 3];
        gsap.fromTo(card,
          { yPercent: 40 * speed, rotate: (i % 2 ? 10 : -10) },
          {
            yPercent: -40 * speed, rotate: (i % 2 ? 3 : -3), ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
          });
      });
      gsap.fromTo(".work__title", { scale: 1 }, {
        scale: 0.86, autoAlpha: 0.55, ease: "none",
        scrollTrigger: { trigger: ".work__grid", start: "top 70%", end: "bottom bottom", scrub: true },
      });
    });

    gsap.from(".work__title .wl", {
      yPercent: 110, stagger: 0.12, duration: 1.2, ease: "expo.out",
      scrollTrigger: { trigger: root.current, start: "top 70%" },
    });

    mm.add("(max-width: 899px)", () => {
      gsap.utils.toArray(".card", root.current).forEach((card) => {
        gsap.from(card, { y: 80, rotate: 4, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 90%" } });
      });
    });
  }, { scope: root });

  return (
    <section className="work" id="work" ref={root}>
      <div className="work__stage">
        <p className="mono work__eyebrow">( SELECTED WORK — 0{projects.length} )</p>
        <h2 className="work__title display">
          <span className="line-mask"><span className="wl">WORK I&apos;M SUPER</span></span>
          <span className="line-mask"><span className="wl"><em className="serif">proud</em> OF.</span></span>
        </h2>
      </div>
      <div className="work__grid">
        {projects.map((p) => <Card p={p} key={p.n} />)}
      </div>
      <div className="work__end marker">more on <a href="https://github.com/Harshraj7718" target="_blank" rel="noopener" data-cursor="GITHUB">github ↗</a></div>
    </section>
  );
}
