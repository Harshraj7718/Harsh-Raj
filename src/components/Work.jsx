import { useRef } from 'react';
import { gsap, useGSAP, isTouch } from '../gsap.js';
import { projects } from '../data.js';

/** Square collage tile: B&W archive photo, a colour block, a typewriter caption and a bolt tab. */
function Card({ p, i }) {
  const ref = useRef(null);

  // 3D tilt + glare that follows the pointer
  const move = (e) => {
    if (isTouch()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    gsap.to(el.querySelector(".tile__tilt"), { rotateY: (x - 0.5) * 16, rotateX: (0.5 - y) * 16, duration: 0.5, ease: "power3.out" });
    gsap.to(el.querySelector(".tile__photo img"), { x: (x - 0.5) * -16, y: (y - 0.5) * -16, duration: 0.6, ease: "power3.out" });
    gsap.to(el.querySelector(".tile__cap"), { x: (x - 0.5) * 14, y: (y - 0.5) * 10, duration: 0.6, ease: "power3.out" });
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const leave = () => {
    const el = ref.current;
    const back = { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" };
    gsap.to(el.querySelectorAll(".tile__tilt, .tile__photo img, .tile__cap"), back);
  };

  const external = p.href.startsWith("http");
  return (
    <a
      ref={ref}
      className={`tile tile--${p.tone} tile--v${i % 3}`}
      href={p.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      data-cursor={external ? "OPEN ↗" : "READ"}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      <div className="tile__tilt">
        <figure className="tile__photo">
          <img src={p.img} alt={p.alt} loading="lazy" decoding="async" />
        </figure>
        <span className="tile__block" aria-hidden="true" />
        <span className="tile__glare" aria-hidden="true" />
        <p className="tile__cap mono">{p.caption.split(" ").map((w, k) => <span key={k}>{w}</span>)}</p>
        <span className="tile__tab" aria-hidden="true">
          <svg viewBox="0 0 40 28"><rect x="1" y="1" width="38" height="26" rx="3" /><path d="M2 3 L20 16 L38 3" /><path d="M21 9 L16 17 H20 L18 23 L25 14 H21 Z" className="tile__bolt" /></svg>
        </span>
        <span className="tile__status mono">{p.status}</span>
      </div>
      <p className="tile__label mono"><span>N° {p.n}</span> · <b>{p.name.join(" ")}</b> <i>↗</i></p>
      <p className="tile__sub serif">{p.sub}</p>
    </a>
  );
}

export default function Work() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // desktop: the title sits pinned (CSS sticky) while the cards fly up over it
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".tile", root.current).forEach((card, i) => {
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
      gsap.utils.toArray(".tile", root.current).forEach((card) => {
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
        {projects.map((p, i) => <Card p={p} i={i} key={p.n} />)}
      </div>
      <div className="work__end marker">more on <a href="https://github.com/Harshraj7718" target="_blank" rel="noopener" data-cursor="GITHUB">github ↗</a></div>
    </section>
  );
}
