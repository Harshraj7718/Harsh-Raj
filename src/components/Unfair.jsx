import { useRef } from 'react';
import { gsap, useGSAP } from '../gsap.js';

export default function Unfair() {
  const root = useRef(null);

  useGSAP(() => {
    const st = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.5 };
    gsap.utils.toArray('.unfair__lines p').forEach((p, i) => {
      gsap.fromTo(p, { xPercent: i % 2 ? -14 : 8 }, { xPercent: i % 2 ? 8 : -14, ease: 'none', scrollTrigger: st });
    });
    gsap.fromTo('.unfair__word--1', { scale: 0.3, rotate: -40, autoAlpha: 0 }, {
      scale: 1, rotate: -8, autoAlpha: 1, ease: 'back.out(2)', duration: 1,
      scrollTrigger: { trigger: root.current, start: 'top 55%' },
    });
    gsap.fromTo('.unfair__word--2', { scale: 0.3, rotate: 40, autoAlpha: 0 }, {
      scale: 1, rotate: 7, autoAlpha: 1, ease: 'back.out(2)', duration: 1, delay: 0.15,
      scrollTrigger: { trigger: root.current, start: 'top 55%' },
    });
    gsap.to('.unfair__word', { yPercent: -60, ease: 'none', scrollTrigger: st });
  }, { scope: root });

  return (
    <section className="unfair" ref={root} aria-label="Hire your unfair advantage">
      <div className="unfair__lines marker" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => <p key={i}>hire your unfair advantage. hire your unfair advantage.</p>)}
      </div>
      <span className="unfair__word unfair__word--1">UNFAIR</span>
      <span className="unfair__word unfair__word--2">YOUR</span>
    </section>
  );
}
