import { useEffect, useRef } from 'react';
import { gsap, useGSAP, SplitText, isTouch, reducedMotion } from '../gsap.js';
import { scrollToHash } from './Header.jsx';
import AsciiHexBg from './ui/ascii-hex-bg.jsx';

const greeting = () => {
  const h = new Date().getHours();
  if (h < 5) return 'night owl';
  if (h < 12) return 'early riser';
  if (h < 18) return 'stranger';
  return 'night owl';
};

/**
 * Words placed over a full-bleed photo:  HELLO {{ name }} / MEET / HARSH
 * The photo runs through a honeycomb ASCII effect (see ui/ascii-hex-bg.jsx).
 */
export default function Hero({ ready }) {
  const root = useRef(null);

  useGSAP(() => {
    const split = SplitText.create('.hw', { type: 'chars', charsClass: 'ch' });
    if (!ready) {
      gsap.set(split.chars, { yPercent: 115, autoAlpha: 0 });
      gsap.set('.hero__bg', { scale: 1.18, autoAlpha: 0 });
      gsap.set('.hero__fade', { autoAlpha: 0, y: 16 });
      gsap.set('.hero__note', { autoAlpha: 0, y: -60, rotation: -18 });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to('.hero__bg', { scale: 1.06, autoAlpha: 1, duration: 2 }, 0)
      .to(split.chars, { yPercent: 0, autoAlpha: 1, duration: 1.2, stagger: 0.045 }, 0.2)
      .to('.hero__fade', { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 1)
      .to('.hero__note', { autoAlpha: 1, y: 0, rotation: 5, duration: 1.4, ease: 'elastic.out(1, 0.55)' }, 1.3);

    if (reducedMotion()) { tl.progress(1); return; }

    // scroll exit — words peel off to the sides, the portrait pushes forward
    const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 };
    gsap.to('.hw--hello', { xPercent: -45, rotation: -6, ease: 'none', scrollTrigger: st });
    gsap.to('.hw--meet', { xPercent: -70, ease: 'none', scrollTrigger: st });
    gsap.to('.hw--name', { xPercent: 40, rotation: 5, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__var', { x: 160, autoAlpha: 0, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__bg-wrap', { scale: 1.12, yPercent: 10, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__note', { y: -160, rotation: -12, ease: 'none', scrollTrigger: st });
  }, { scope: root, dependencies: [ready], revertOnUpdate: true });

  // mouse parallax on layers
  useEffect(() => {
    if (isTouch() || reducedMotion()) return;
    const el = root.current;
    const layers = [...el.querySelectorAll('[data-depth]')].map((n) => ({
      d: parseFloat(n.dataset.depth),
      x: gsap.quickTo(n, 'x', { duration: 1.1, ease: 'power3' }),
      y: gsap.quickTo(n, 'y', { duration: 1.1, ease: 'power3' }),
    }));
    const move = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      layers.forEach((l) => { l.x(nx * l.d * 50); l.y(ny * l.d * 30); });
    };
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  }, []);

  return (
    <section className="hero" ref={root}>
      <h1 className="sr-only">Hello, meet Harsh — an AI / software engineer who ships.</h1>

      {/* photo background — honeycomb ASCII effect with the face revealed */}
      <div className="hero__bg-wrap">
        <div className="hero__bg" data-depth="0.18">
          <AsciiHexBg src="/assets/harsh-lights.jpg" alt="Harsh Raj under hanging string lights at night" />
        </div>
      </div>
      <div className="hero__shade" aria-hidden="true" />

      {/* the words, over the photo */}
      <div className="hero__words" aria-hidden="true">
        <span className="hw hw--hello" data-depth="-0.6">HELLO</span>
        <span className="hero__var mono hero__fade" data-depth="-0.3">{`{{ ${greeting()} }}`}</span>
        <span className="hw hw--meet" data-depth="-0.45">MEET</span>
        <span className="hero__hi marker hero__fade" data-depth="-0.5">hi!</span>
        <span className="hw hw--name" data-depth="-0.7">HARSH</span>
      </div>

      <p className="hero__sub mono hero__fade">AN AI / SOFTWARE ENGINEER<br />WHO DESIGNS, BUILDS &amp; SHIPS.</p>

      {/* taped note — points to the notes section */}
      <a href="#notes" className="hero__note" data-cursor="READ" data-depth="0.8"
        onClick={(e) => { e.preventDefault(); scrollToHash('#notes'); }}>
        <span className="hero__tape" aria-hidden="true" />
        <span className="hero__note-k mono">N° 01 — FOR YOU</span>
        <span className="hero__note-t">psst… I left you<br />a note.</span>
        <span className="hero__note-a mono">READ IT ↓</span>
      </a>
    </section>
  );
}
