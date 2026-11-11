import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger, SplitText, reducedMotion } from '../gsap.js';
import Magnetic from './Magnetic.jsx';
import { scrollToHash } from './Header.jsx';
import { skills } from '../data.js';

export default function Person() {
  const root = useRef(null);

  useGSAP(() => {
    const items = gsap.utils.toArray('.person__skills li');

    // depth-of-field: words blur out the further they are from screen centre
    const update = () => {
      const mid = window.innerHeight / 2;
      let best = null, bestD = Infinity;
      items.forEach((li) => {
        const r = li.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        const n = Math.min(d / (window.innerHeight * 0.5), 1);
        gsap.set(li, {
          filter: reducedMotion() ? 'none' : `blur(${(n * 9).toFixed(2)}px)`,
          opacity: 1 - n * 0.8,
          scale: 1 - n * 0.12,
          x: n * -30,
        });
        if (d < bestD) { bestD = d; best = li; }
      });
      items.forEach((li) => li.classList.toggle('is-center', li === best && bestD < 90));
    };
    ScrollTrigger.create({ trigger: '.person__skills', start: 'top bottom', end: 'bottom top', onUpdate: update, onRefresh: update });
    update();

    const head = SplitText.create('.person__head', { type: 'lines,chars', linesClass: 'line-mask' });
    gsap.from(head.chars, {
      yPercent: 110, stagger: 0.02, duration: 0.9, ease: 'expo.out',
      scrollTrigger: { trigger: '.person__head', start: 'top 85%' },
    });
    gsap.from('.person__copy p, .person__copy .bracket', {
      y: 30, autoAlpha: 0, stagger: 0.1, duration: 0.9, ease: 'expo.out',
      scrollTrigger: { trigger: '.person__copy', start: 'top 75%' },
    });
  }, { scope: root });

  return (
    <section className="person" id="about" ref={root}>
      <div className="person__copy">
        <h2 className="display person__head">I'M YOUR GUY<br />TO <em className="serif">ship</em> SH*T</h2>
        <p>
          i've built two startups' products solo — from figma to FastAPI to prod.
          i've turned keyword search into semantic search that actually gets what people mean.
          i've shipped AI agents that answer from real data, not vibes.
          name it, i've done it. if not, eh, i'll just figure it out.
        </p>
        <p>whenever, wherever, i don't do mediocre.</p>
        <Magnetic>
          <a href="#contact" className="bracket mono" onClick={(e) => { e.preventDefault(); scrollToHash('#contact'); }}><span>PUT ME TO WORK</span></a>
        </Magnetic>
      </div>
      <div className="person__skills">
        <ul>{skills.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </section>
  );
}
