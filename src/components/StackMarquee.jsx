import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '../gsap.js';
import { stackRow1, stackRow2 } from '../data.js';

/** Two tilted tape-strips that run opposite ways and skew with scroll velocity. */
export default function StackMarquee() {
  const root = useRef(null);

  useGSAP(() => {
    const rows = gsap.utils.toArray('.tape__track');
    const loops = rows.map((r, i) =>
      gsap.fromTo(r, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 28, ease: 'none', repeat: -1 }));

    const skewTo = gsap.quickTo(rows, 'skewX', { duration: 0.5, ease: 'power3' });
    ScrollTrigger.create({
      trigger: root.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const v = self.getVelocity();
        skewTo(gsap.utils.clamp(-14, 14, v / -180));
        loops.forEach((l) => {
          gsap.to(l, { timeScale: 1 + Math.min(Math.abs(v) / 250, 6), duration: 0.2, overwrite: true });
          gsap.to(l, { timeScale: 1, duration: 1, delay: 0.25 });
        });
      },
    });
  }, { scope: root });

  const row = (list) => [...list, ...list].map((t, i) => (
    <span key={i}>{t}<i>✦</i></span>
  ));

  return (
    <section className="tape" ref={root} aria-label="Tech stack">
      <div className="tape__strip tape__strip--a"><div className="tape__track">{row(stackRow1)}</div></div>
      <div className="tape__strip tape__strip--b"><div className="tape__track">{row(stackRow2)}</div></div>
    </section>
  );
}
