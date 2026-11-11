import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '../gsap.js';
import Magnetic from './Magnetic.jsx';
import ScrambleLink from './ScrambleLink.jsx';
import { profile } from '../data.js';

const LINKS = [
  ['#about', 'ABOUT'],
  ['#experience', 'EXPERIENCE'],
  ['#work', 'WORK'],
  ['#faq', 'BEFORE YOU ASK'],
  ['#notes', 'A NOTE'],
  ['#contact', 'SAY HI'],
];

export const scrollToHash = (hash) => {
  const el = document.querySelector(hash);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.6, offset: -40 });
  else el.scrollIntoView({ behavior: 'smooth' });
};

export default function Header() {
  const header = useRef(null);
  const menu = useRef(null);
  const tl = useRef(null);
  const [open, setOpen] = useState(false);

  // show after hero, hide on scroll-down, reveal on scroll-up
  useGSAP(() => {
    gsap.set(header.current, { yPercent: -150 });
    ScrollTrigger.create({
      start: () => window.innerHeight * 0.7,
      end: 'max',
      onUpdate: (self) => {
        gsap.to(header.current, { yPercent: self.direction === 1 && self.getVelocity() > 50 ? -150 : 0, duration: 0.4, ease: 'power3.out', overwrite: true });
      },
      onLeaveBack: () => gsap.to(header.current, { yPercent: -150, duration: 0.4, overwrite: true }),
    });
  });

  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true })
      .set(menu.current, { visibility: 'visible' })
      .fromTo(menu.current, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.9, ease: 'expo.inOut' })
      .from('.menu__list .menu__item-inner', { yPercent: 120, rotate: 4, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, '-=0.45')
      .from('.menu__foot > *', { autoAlpha: 0, y: 20, stagger: 0.05, duration: 0.5 }, '-=0.6');
  }, { scope: menu });

  useEffect(() => {
    if (!tl.current) return;
    if (open) {
      window.__lenis?.stop();
      document.body.classList.add('menu-open');
      gsap.set(header.current, { yPercent: 0 });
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

  return (
    <>
      <header className="header" ref={header}>
        <Magnetic>
          <a href="#top" className="logo" onClick={(e) => go(e, '#top')}>Harsh<span className="logo__bolt">⚡</span></a>
        </Magnetic>
        <Magnetic strength={0.5}>
          <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            <span /><span />
          </button>
        </Magnetic>
      </header>

      <nav className="menu" ref={menu} aria-hidden={!open}>
        <ul className="menu__list">
          {LINKS.map(([href, label], i) => (
            <li key={href}>
              <div className="menu__item-inner">
                <em className="mono">0{i + 1}</em>
                <ScrambleLink href={href} onClick={(e) => go(e, href)}>{label}</ScrambleLink>
              </div>
            </li>
          ))}
        </ul>
        <div className="menu__foot mono">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener">LINKEDIN ↗</a>
          <a href={profile.github} target="_blank" rel="noopener">GITHUB ↗</a>
          <span>PUNE, INDIA</span>
        </div>
      </nav>
    </>
  );
}
