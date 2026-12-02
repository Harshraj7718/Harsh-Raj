import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '../gsap.js';
import Magnetic from './Magnetic.jsx';
import Logo from './Logo.jsx';

const LINKS = [
  ['#top', 'HOME'],
  ['#work', 'WORK'],
  ['#about', 'ABOUT'],
  ['#experience', 'EXPERIENCE'],
  ['#faq', 'BEFORE YOU ASK'],
  ['#notes', 'A NOTE'],
  ['#contact', 'SAY HI'],
];

export const scrollToHash = (hash) => {
  const el = document.querySelector(hash);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.6, offset: hash === '#top' ? 0 : -40 });
  else el.scrollIntoView({ behavior: 'smooth' });
};

/** Which menu entry is on screen right now (for the dot). */
function currentHash() {
  const y = window.innerHeight * 0.4;
  let best = '#top';
  LINKS.forEach(([h]) => {
    const el = h === '#top' ? null : document.querySelector(h);
    if (el && el.getBoundingClientRect().top <= y) best = h;
  });
  return best;
}

/** Split lightning bolt, striped — the close button (a boy's take on the broken heart). */
function SplitBolt() {
  return (
    <svg viewBox="0 0 64 64" className="splitbolt" aria-hidden="true">
      <defs>
        <pattern id="stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
          <rect width="6" height="3.2" fill="currentColor" />
        </pattern>
      </defs>
      <path className="splitbolt__l" d="M30 4 L10 36 H26 L20 60 L30 44 L26 40 L32 30 L28 26 Z" fill="url(#stripes)" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path className="splitbolt__r" d="M36 4 L50 4 L40 26 L54 26 L28 62 L34 44 L30 40 L36 30 L32 26 Z" fill="url(#stripes)" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header() {
  const header = useRef(null);
  const menu = useRef(null);
  const tl = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#top');
  const [hover, setHover] = useState(null);

  // ink flips to cream while a dark section sits under the header
  useGSAP(() => {
    const sections = gsap.utils.toArray('[data-dark]');
    const update = () => {
      const probe = (header.current?.offsetTop || 0) + 40;
      const dark = sections.some((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      header.current?.classList.toggle('is-light', dark);
    };
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update });
    update();
  });

  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true })
      .set(menu.current, { visibility: 'visible' })
      .fromTo(menu.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'expo.inOut' })
      .from('.menu__list a', { yPercent: 110, duration: 0.8, stagger: 0.05, ease: 'expo.out' }, '-=0.4');
  }, { scope: menu });

  useEffect(() => {
    if (!tl.current) return;
    if (open) {
      setActive(currentHash());
      window.__lenis?.stop();
      document.body.classList.add('menu-open');
      tl.current.timeScale(1).play();
    } else {
      window.__lenis?.start();
      document.body.classList.remove('menu-open');
      tl.current.timeScale(1.6).reverse();
    }
  }, [open]);

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const go = (e, hash) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToHash(hash), open ? 500 : 0);
  };

  const dotOn = hover || active;

  return (
    <>
      <header className="header" ref={header}>
        <Magnetic>
          <a href="#top" className="logo" onClick={(e) => go(e, '#top')} data-cursor="HOME" aria-label="Harsh Raj — home"><Logo /></a>
        </Magnetic>
        <Magnetic strength={0.5}>
          <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            <span className="burger__lines" aria-hidden="true"><i /><i /><i /></span>
            <SplitBolt />
          </button>
        </Magnetic>
      </header>

      <nav className="menu" ref={menu} aria-hidden={!open} aria-label="Menu">
        <ul className="menu__list" onMouseLeave={() => setHover(null)}>
          {LINKS.map(([href, label]) => (
            <li key={href} className={dotOn === href ? 'is-on' : ''}>
              <a href={href} onClick={(e) => go(e, href)} onMouseEnter={() => setHover(href)} tabIndex={open ? 0 : -1}>
                <span className="menu__dot" aria-hidden="true" />{label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
