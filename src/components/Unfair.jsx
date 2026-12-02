import { useRef } from 'react';
import { gsap, useGSAP } from '../gsap.js';

const WORDS = [
  ['HIRE', 'unfair__word--1'],
  ['YOUR', 'unfair__word--2'],
  ['UNFAIR', 'unfair__word--3'],
  ['ADVANTAGE', 'unfair__word--4'],
];

/** Cream wall of scribbled handwriting, four marker words slapped on top. */
export default function Unfair() {
  const root = useRef(null);

  useGSAP(() => {
    const st = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.5 };
    gsap.utils.toArray('.unfair__lines p').forEach((p, i) => {
      gsap.fromTo(p, { xPercent: i % 2 ? -12 : 4 }, { xPercent: i % 2 ? 4 : -12, ease: 'none', scrollTrigger: st });
    });
    gsap.utils.toArray('.unfair__word').forEach((w, i) => {
      gsap.fromTo(w, { scale: 0.2, rotate: i % 2 ? 40 : -40, autoAlpha: 0 }, {
        scale: 1, rotate: [-7, 5, -4, 3][i], autoAlpha: 1, ease: 'back.out(2.2)', duration: 0.9, delay: i * 0.12,
        scrollTrigger: { trigger: root.current, start: 'top 60%' },
      });
      gsap.to(w, { yPercent: -30 - i * 12, ease: 'none', scrollTrigger: st });
    });
  }, { scope: root });

  return (
    <section className="unfair" ref={root} aria-label="Hire your unfair advantage">
      <div className="unfair__lines" aria-hidden="true">
        {Array.from({ length: 11 }).map((_, i) => (
          <p key={i}>hire your unfair advantage · hire your unfair advantage · hire your unfair advantage ·</p>
        ))}
      </div>
      {WORDS.map(([w, c]) => <span key={w} className={`unfair__word marker ${c}`}>{w}</span>)}
    </section>
  );
}
