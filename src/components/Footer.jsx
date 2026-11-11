import { useRef } from 'react';
import { gsap, useGSAP, SplitText } from '../gsap.js';
import Magnetic from './Magnetic.jsx';
import ScrambleLink from './ScrambleLink.jsx';
import { scrollToHash } from './Header.jsx';
import { profile } from '../data.js';

const NAV = [
  ['#about', 'ABOUT'],
  ['#experience', 'EXPERIENCE'],
  ['#work', 'WORK'],
  ['#faq', 'BEFORE YOU ASK'],
  ['https://booklynkev.com', 'BOOKLYNK EV'],
  ['https://frictioncharge.com', 'FRICTION CHARGE'],
  ['https://aivora-sooty-sigma.vercel.app', 'AIVORA'],
  [profile.github, 'GITHUB'],
];

export default function Footer() {
  const root = useRef(null);

  useGSAP(() => {
    const giant = SplitText.create('.footer__giant', { type: 'chars', charsClass: 'gch' });
    gsap.from(giant.chars, {
      yPercent: 100, stagger: { each: 0.04, from: 'center' }, ease: 'expo.out', duration: 1.4,
      scrollTrigger: { trigger: '.footer__giant', start: 'top 98%' },
    });
    gsap.from('.footer__cta .ch-line', {
      yPercent: 110, stagger: 0.1, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: '.footer__cta', start: 'top 85%' },
    });
  }, { scope: root });

  const nav = (e, href) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    scrollToHash(href);
  };

  return (
    <footer className="footer" id="contact" ref={root}>
      <div className="footer__cta">
        <p className="mono eyebrow">( GOT A HARD PROBLEM? )</p>
        <h2 className="display">
          <span className="line-mask"><span className="ch-line">LET'S MAKE IT</span></span>
          <span className="line-mask"><span className="ch-line"><em className="serif">someone else's</em></span></span>
          <span className="line-mask"><span className="ch-line">PROBLEM.</span></span>
        </h2>
        <Magnetic strength={0.3}>
          <a className="pill" href={`mailto:${profile.email}`} data-cursor="SAY HI">
            <span className="pill__fill" aria-hidden="true" />
            <span className="pill__text">{profile.email}</span>
          </a>
        </Magnetic>
      </div>

      <div className="footer__row">
        <div className="footer__hi">
          <a href="#top" className="logo logo--big" onClick={(e) => nav(e, '#top')}>Harsh<span className="logo__bolt">⚡</span></a>
          <p>i'm even better in conversation.<br />say hi at</p>
          <ul className="socials">
            <li><Magnetic><ScrambleLink href={profile.linkedin} target="_blank" rel="noopener">LINKEDIN</ScrambleLink></Magnetic></li>
            <li><Magnetic><ScrambleLink href={profile.github} target="_blank" rel="noopener">GITHUB</ScrambleLink></Magnetic></li>
            <li><Magnetic><ScrambleLink href={`mailto:${profile.email}`}>MAIL</ScrambleLink></Magnetic></li>
            <li><Magnetic><ScrambleLink href={`tel:${profile.phone}`}>CALL</ScrambleLink></Magnetic></li>
            <li><Magnetic><ScrambleLink href={profile.resume} target="_blank" rel="noopener">RESUME</ScrambleLink></Magnetic></li>
          </ul>
        </div>
        <button className="bracket mono footer__top" onClick={() => scrollToHash('#top')}><span>BACK TO TOP</span></button>
        <ul className="footer__nav">
          {NAV.map(([href, label], i) => (
            <li key={label}>
              <ScrambleLink
                href={href}
                onClick={(e) => nav(e, href)}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
              >{label}</ScrambleLink>
              <em>0{i + 1}</em>
            </li>
          ))}
        </ul>
      </div>

      <div className="footer__legal mono">
        <span>HANDMADE WITH ☕ AND 🧠 AND ⌨️ — REACT + GSAP</span>
        <span>© 2026 HARSH RAJ, ALL RIGHTS RESERVED.</span>
      </div>
      <div className="footer__giant" aria-hidden="true">BREAK NORMAL</div>
    </footer>
  );
}
