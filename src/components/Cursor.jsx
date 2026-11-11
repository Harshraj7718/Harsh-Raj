import { useEffect, useRef } from 'react';
import { gsap, isTouch } from '../gsap.js';

/**
 * Two-part cursor: a fast dot and a lagging ring (mix-blend difference).
 * Elements with data-cursor="label" grow the ring and show the label.
 */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);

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
      const text = t.getAttribute('data-cursor');
      if (text) {
        label.current.textContent = text;
        ring.current.classList.add('is-label');
        gsap.to(ring.current, { scale: 3.4, backgroundColor: '#F2EBDD', borderColor: 'transparent', duration: 0.4, ease: 'expo.out' });
        gsap.to(label.current, { autoAlpha: 1, duration: 0.2 });
        gsap.to(dot.current, { scale: 0, duration: 0.2 });
      } else {
        gsap.to(ring.current, { scale: 1.8, duration: 0.4, ease: 'expo.out' });
        gsap.to(dot.current, { scale: 0.4, duration: 0.2 });
      }
    };
    const out = (e) => {
      const t = e.target.closest('[data-cursor], a, button');
      if (!t || t.contains(e.relatedTarget)) return;
      ring.current.classList.remove('is-label');
      gsap.to(ring.current, { scale: 1, backgroundColor: 'transparent', borderColor: '#ffffff', duration: 0.4, ease: 'expo.out' });
      gsap.to(label.current, { autoAlpha: 0, duration: 0.15 });
      gsap.to(dot.current, { scale: 1, duration: 0.2 });
    };
    const down = () => gsap.to(ring.current, { scale: '-=0.3', duration: 0.15 });
    const up = () => gsap.to(ring.current, { scale: '+=0.3', duration: 0.25 });
    const leave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.2 });

    // content can scroll out from under a still pointer — drop a stale label
    let last = { x: -1, y: -1 };
    const track = (e) => { last = { x: e.clientX, y: e.clientY }; };
    const recheck = () => {
      if (!ring.current.classList.contains('is-label')) return;
      const el = document.elementFromPoint(last.x, last.y);
      if (el && el.closest('[data-cursor]')) return;
      ring.current.classList.remove('is-label');
      gsap.to(ring.current, { scale: 1, backgroundColor: 'transparent', borderColor: '#ffffff', duration: 0.3 });
      gsap.to(label.current, { autoAlpha: 0, duration: 0.15 });
      gsap.to(dot.current, { scale: 1, duration: 0.2 });
    };
    window.addEventListener('pointermove', track);
    window.addEventListener('scroll', recheck, { passive: true });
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
      window.removeEventListener('pointermove', track);
      window.removeEventListener('scroll', recheck);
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
      <div className="cursor-ring" ref={ring} aria-hidden="true"><span ref={label} /></div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
