import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../gsap.js';

const WORDS = ['THINK', 'BUILD', 'SHIP', 'HARSH'];

export default function Preloader({ onDone }) {
  const root = useRef(null);
  const count = useRef(null);

  useGSAP(() => {
    document.body.style.overflow = 'hidden';
    const finish = () => {
      document.body.style.overflow = '';
      onDone();
    };
    if (reducedMotion()) {
      gsap.set(root.current, { display: 'none' });
      finish();
      return;
    }

    const counter = { v: 0 };
    const words = gsap.utils.toArray('.pre__word', root.current);
    const tl = gsap.timeline();

    tl.to(counter, {
      v: 100,
      duration: 2.4,
      ease: 'power2.inOut',
      onUpdate: () => { count.current.textContent = String(Math.round(counter.v)).padStart(3, '0'); },
    }, 0);
    tl.to('.pre__bar i', { scaleX: 1, duration: 2.4, ease: 'power2.inOut' }, 0);

    words.forEach((w, i) => {
      tl.fromTo(w, { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: 'power3.out' }, i * 0.6);
      if (i < words.length - 1) tl.to(w, { yPercent: -110, duration: 0.4, ease: 'power3.in' }, i * 0.6 + 0.45);
    });

    tl.to('.pre__inner', { autoAlpha: 0, duration: 0.3 }, '+=0.15');
    tl.to('.pre__panel', {
      yPercent: -100,
      duration: 0.9,
      ease: 'expo.inOut',
      stagger: 0.07,
    });
    tl.add(finish, '-=0.55');
    tl.set(root.current, { display: 'none' });
  }, { scope: root });

  return (
    <div className="pre" ref={root} aria-hidden="true">
      <div className="pre__panels">
        {[0, 1, 2, 3, 4].map((i) => <span className="pre__panel" key={i} />)}
      </div>
      <div className="pre__inner">
        <div className="pre__words">
          {WORDS.map((w) => <span className="pre__word" key={w}>{w}{w === 'HARSH' ? <em>⚡</em> : '.'}</span>)}
        </div>
        <div className="pre__meta mono">
          <span>LOADING THE GOOD STUFF</span>
          <span ref={count}>000</span>
        </div>
        <div className="pre__bar"><i /></div>
      </div>
    </div>
  );
}
