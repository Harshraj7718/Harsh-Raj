import { useRef } from 'react';
import { gsap, useGSAP, SplitText } from '../gsap.js';
import { scrollToHash } from './Header.jsx';

// little pen strokes scattered around the quote (x%, y%, rotation)
const DASHES = [
  [6, 18, -20], [92, 12, 30], [14, 78, 12], [48, 88, -8], [80, 70, 22], [70, 22, -30], [30, 8, 8], [96, 50, -12],
];

/** A big handwritten quote on cream, an envelope with a bolt seal that opens the notes. */
export default function Quote() {
  const root = useRef(null);

  useGSAP(() => {
    const split = SplitText.create('.quote__text', { type: 'words', wordsClass: 'qw' });
    gsap.fromTo(split.words,
      { opacity: 0.08, y: 14, rotate: -3 },
      {
        opacity: 1, y: 0, rotate: 0, stagger: 0.08, ease: 'none',
        scrollTrigger: { trigger: '.quote__text', start: 'top 80%', end: 'bottom 50%', scrub: 0.5 },
      });
    gsap.from('.quote__cite', {
      autoAlpha: 0, x: -30, duration: 0.8, ease: 'expo.out',
      scrollTrigger: { trigger: '.quote__cite', start: 'top 92%' },
    });
    gsap.from('.quote__dash', {
      scale: 0, rotate: 90, stagger: 0.05, duration: 0.8, ease: 'back.out(2)',
      scrollTrigger: { trigger: root.current, start: 'top 60%' },
    });
    gsap.fromTo('.envelope', { y: 80, rotate: 18 }, {
      y: -40, rotate: -6, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  }, { scope: root });

  return (
    <section className="quote" ref={root}>
      {DASHES.map(([x, y, r], i) => (
        <span key={i} className="quote__dash" aria-hidden="true" style={{ left: `${x}%`, top: `${y}%`, rotate: `${r}deg` }} />
      ))}
      <blockquote className="quote__text">
        “ship it. break it. fix it. ship it again. that's not a process… that's a lifestyle.”
      </blockquote>
      <cite className="quote__cite">— me, at 2am, mid-deploy</cite>

      <a href="#notes" className="envelope" data-cursor="OPEN" aria-label="Open the notes I left you"
        onClick={(e) => { e.preventDefault(); scrollToHash('#notes'); }}>
        <svg viewBox="0 0 120 84" aria-hidden="true">
          <rect x="2" y="2" width="116" height="80" rx="6" className="envelope__body" />
          <path d="M4 6 L60 46 L116 6" className="envelope__flap" />
          <path d="M4 80 L46 38 M116 80 L74 38" className="envelope__fold" />
          <circle cx="60" cy="46" r="13" className="envelope__seal" />
          <path d="M62 36 L54 48 H60 L57 57 L66 44 H60 Z" className="envelope__bolt" />
        </svg>
      </a>
    </section>
  );
}
