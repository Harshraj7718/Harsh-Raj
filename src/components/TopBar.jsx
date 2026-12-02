import { useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '../gsap.js';

const LINE = "OPEN TO SDE & AI ENGINEER ROLES??!! HIRE ME BEFORE SOMEONE ELSE DOES";

export default function TopBar() {
  const root = useRef(null);
  const track = useRef(null);
  const [closed, setClosed] = useState(false);

  useGSAP(() => {
    // infinite marquee whose speed + direction react to scroll velocity
    const loop = gsap.to(track.current, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      onUpdate: (self) => {
        const v = self.getVelocity() / 300;
        gsap.to(loop, { timeScale: gsap.utils.clamp(-6, 6, self.direction * (1 + Math.abs(v))), duration: 0.2, overwrite: true });
        gsap.to(loop, { timeScale: self.direction, duration: 1.2, delay: 0.25, overwrite: false });
      },
    });
    gsap.to('.topbar__progress', {
      scaleX: 1, ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });
  }, { scope: root });

  const close = () => {
    gsap.to(root.current, {
      yPercent: -100, duration: 0.5, ease: 'expo.in',
      onComplete: () => { setClosed(true); document.body.classList.add('no-bar'); },
    });
  };

  if (closed) return null;
  const items = Array.from({ length: 8 });

  return (
    <div className="topbar" ref={root}>
      <div className="topbar__track" ref={track}>
        {items.map((_, i) => (
          <span key={i}>{LINE}<i>⚡</i></span>
        ))}
      </div>
      <button className="topbar__close" onClick={close} aria-label="Close banner">✕</button>
      <span className="topbar__progress" />
    </div>
  );
}
