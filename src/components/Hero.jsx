import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, SplitText, isTouch, reducedMotion } from '../gsap.js';
import { scrollToHash } from './Header.jsx';
import Signature from './Signature.jsx';

const NAME_KEY = 'hello-name';
const PLACEHOLDER = 'first name';
const cleanName = (v) => v.replace(/[^\p{L}\p{M}' -]/gu, '').replace(/\s{2,}/g, ' ').slice(0, 18);
const readName = () => { try { return localStorage.getItem(NAME_KEY) || ''; } catch { return ''; } };
const saveName = (v) => {
  try {
    if (v) localStorage.setItem(NAME_KEY, v);
    else localStorage.removeItem(NAME_KEY);
  } catch { /* storage blocked — the name just won't be remembered */ }
};

/** HELLO {{ ____ }} — the visitor types their first name into the braces; it's remembered on this browser. */
function NameSlot() {
  const [name, setName] = useState(readName);
  const width = Math.max(name.length, name ? 1 : PLACEHOLDER.length) + 0.4;
  return (
    <label className="hero__var mono hero__fade" data-depth="-0.3" data-cursor="TYPE">
      <span aria-hidden="true">{'{{'}</span>
      <input
        className="hero__name"
        type="text"
        value={name}
        placeholder={PLACEHOLDER}
        aria-label="Your first name"
        autoComplete="given-name"
        autoCapitalize="words"
        spellCheck={false}
        maxLength={18}
        style={{ width: `${width}ch` }}
        onChange={(e) => { const v = cleanName(e.target.value); setName(v); saveName(v.trim()); }}
        onBlur={() => setName((v) => v.trim())}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === 'Escape') e.currentTarget.blur(); }}
      />
      <span aria-hidden="true">{'}}'}</span>
    </label>
  );
}

/**
 * HELLO {{ first name }} / MEET / HARSH, all in red around the cut-out,
 * around the pencil portrait.
 */
export default function Hero({ ready }) {
  const root = useRef(null);

  useGSAP(() => {
    const split = SplitText.create('.hw', { type: 'chars', charsClass: 'ch' });
    if (!ready) {
      gsap.set(split.chars, { yPercent: 115, autoAlpha: 0 });
      gsap.set('.hero__cut', { yPercent: 14, autoAlpha: 0 });
      gsap.set('.hero__fade', { autoAlpha: 0, y: 16 });
      gsap.set('.hero__note', { autoAlpha: 0, y: -60, rotation: -18 });
      gsap.set('.signature__name', { clipPath: 'inset(0% 100% 0% 0%)' });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to('.hero__cut', { yPercent: 0, autoAlpha: 1, duration: 1.6 }, 0)
      .to(split.chars, { yPercent: 0, autoAlpha: 1, duration: 1.2, stagger: 0.045 }, 0.2)
      .to('.hero__fade', { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 1)
      .to('.hero__note', { autoAlpha: 1, y: 0, rotation: 5, duration: 1.4, ease: 'elastic.out(1, 0.55)' }, 1.3)
      // the signature writes itself, left to right
      .to('.signature__name', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power2.inOut' }, 1.6);

    if (reducedMotion()) { tl.progress(1); return; }

    // scroll exit — words peel off to the sides, the portrait sinks
    const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 };
    gsap.to('.hw--hello', { xPercent: -45, rotation: -6, ease: 'none', scrollTrigger: st });
    gsap.to('.hw--meet', { xPercent: -70, ease: 'none', scrollTrigger: st });
    gsap.to('.hw--name', { xPercent: 40, rotation: 5, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__var, .hero__sub, .hero__sign', { x: 160, autoAlpha: 0, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__cut-layer', { yPercent: 14, ease: 'none', scrollTrigger: st });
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
      <h1 className="sr-only">Hello, meet Harsh — an AI / software engineer who designs, builds and ships.</h1>

      {/* the pencil portrait */}
      <div className="hero__cut-layer">
        <div className="hero__cut-wrap">
          <div className="hero__cut" data-depth="0.22">
            <img src="/assets/harsh-sketch.webp" alt="Harsh Raj in a dark shirt, hands in his pockets, head tilted"
              width="1024" height="1536" fetchpriority="high" decoding="async" />
          </div>
        </div>
      </div>

      {/* the words, in front */}
      <div className="hero__words" aria-hidden="true">
        <span className="hw hw--hello" data-depth="-0.6">HELLO</span>
        <span className="hw hw--meet" data-depth="-0.45">MEET</span>
        <span className="hw hw--name" data-depth="-0.7">HARSH</span>
      </div>
      <NameSlot />
      <div className="hero__sign" aria-hidden="true"><Signature /></div>

      <p className="hero__sub mono hero__fade">AN AI / SOFTWARE ENGINEER WHO DESIGNS, BUILDS &amp; SHIPS.</p>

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
