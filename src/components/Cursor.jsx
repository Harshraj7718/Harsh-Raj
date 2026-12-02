import { useEffect, useRef } from 'react';
import { gsap, isTouch } from '../gsap.js';

/**
 * Two-part cursor: a red four-point spark (fast) and a lagging red ring.
 * Links, buttons and [data-cursor] elements swell the ring and spin the spark.
 */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (isTouch()) return;
    document.documentElement.classList.add('has-cursor');

    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' });

    const move = (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); };

    const over = (e) => {
      const t = e.target.closest('[data-cursor], a, button');
      if (!t) return;
      dot.current.classList.add('is-hot');
      // no label text — hovering just changes the cursor: ring swells, spark spins (see .is-hot)
      gsap.to(ring.current, { scale: 1.8, duration: 0.4, ease: 'expo.out' });
      gsap.to(dot.current, { scale: 0.6, duration: 0.2 });
    };
    const out = (e) => {
      const t = e.target.closest('[data-cursor], a, button');
      if (!t || t.contains(e.relatedTarget)) return;
      dot.current.classList.remove('is-hot');
      gsap.to(ring.current, { scale: 1, duration: 0.4, ease: 'expo.out' });
      gsap.to(dot.current, { scale: 1, duration: 0.2 });
    };
    const down = () => gsap.to(ring.current, { scale: '-=0.3', duration: 0.15 });
    const up = () => gsap.to(ring.current, { scale: '+=0.3', duration: 0.25 });
    const leave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.2 });

    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerout', out);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerout', out);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true"></div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
