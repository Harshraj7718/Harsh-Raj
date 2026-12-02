import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../gsap.js';
import Logo from './Logo.jsx';

// flashed one after another, each one filling the screen with a photo that matches the word
// (photos: Unsplash, free licence — credits in public/assets/loader/CREDITS.md)
const SLIDES = [
  { word: 'THINK', img: '/assets/loader/think.jpg', alt: 'A glowing light bulb', side: 'l' },
  { word: 'BUILD', img: '/assets/loader/build.jpg', alt: 'A laptop keyboard lit in neon', side: 'r' },
  { word: 'BREAK', img: '/assets/loader/break.jpg', alt: 'Shattered glass', side: 'l' },
  { word: 'FIX', img: '/assets/loader/fix.jpg', alt: 'A hand holding an adjustable wrench', side: 'r' },
  { word: 'SHIP', img: '/assets/loader/ship.jpg', alt: 'A rocket lifting off', side: 'l' },
  { word: 'REPEAT', img: '/assets/loader/repeat.jpg', alt: 'A spiral staircase', side: 'r' },
];

export default function Preloader({ onDone }) {
  const root = useRef(null);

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

    const slides = gsap.utils.toArray('.pre__slide', root.current);
    const tl = gsap.timeline({ delay: 0.2 });
    slides.forEach((s, i) => {
      const last = i === slides.length - 1;
      const word = s.querySelector('.pre__word, .pre__logo');
      const img = s.querySelector('.pre__card img');
      const at = i * 0.3;
      tl.set(s, { autoAlpha: 1 }, at);
      tl.fromTo(word, { scale: last ? 0.9 : 1.08 }, { scale: 1, duration: last ? 0.6 : 0.28, ease: 'power2.out' }, at);
      if (img) tl.fromTo(img, { scale: 1.3, rotate: i % 2 ? 3 : -3 }, { scale: 1, rotate: 0, duration: 0.3, ease: 'power2.out' }, at);
      if (!last) tl.set(s, { autoAlpha: 0 }, at + 0.28);
    });
    tl.to('.pre__slide:last-child', { yPercent: -30, autoAlpha: 0, duration: 0.45, ease: 'power3.in' }, '+=0.45');
    tl.to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' }, '-=0.1');
    tl.add(finish, '-=0.6');
    tl.set(root.current, { display: 'none' });
  }, { scope: root });

  return (
    <div className="pre" ref={root} aria-hidden="true">
      {SLIDES.map((s) => (
        <div className={`pre__slide pre__slide--${s.side}`} key={s.word}>
          <div className="pre__card"><img src={s.img} alt="" decoding="async" /></div>
          <span className="pre__word">{s.word}</span>
        </div>
      ))}
      <div className="pre__slide pre__slide--logo"><Logo className="pre__logo" /></div>
    </div>
  );
}
