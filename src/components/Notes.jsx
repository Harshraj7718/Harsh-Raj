import { useRef } from 'react';
import { gsap, useGSAP, SplitText } from '../gsap.js';
import { CrumpledPaperReveal } from './ui/crumpled-paper-reveal';

/** Three crumpled pages from Harsh: a handwritten letter, a photo print, a typed note. */
const SHEETS = [
  {
    kind: 'letter',
    label: 'Handwritten note from Harsh',
    date: 'Pune, 2 a.m.',
    greeting: 'Hey you,',
    body: [
      'Thanks for scrolling this far. Most people leave at the hero, so you are already my favourite visitor.',
      'I like hard problems: AI that actually ships, products people use, systems that hold up at 3 a.m.',
      'If you have one of those lying around, I would love to hear about it.',
    ],
    closing: 'Talk soon,',
    signature: 'Harsh',
    ink: '#1E1E1E',
  },
  {
    kind: 'photo',
    label: 'Photo print: Harsh, late night',
    image: '/assets/harsh-night.jpg',
    alt: 'Harsh Raj photographed at night',
    caption: 'Pune — late nights, shipping',
    date: "Nov '26",
  },
  {
    kind: 'typed',
    label: 'Typed note from Harsh Raj',
    letterhead: 'Harsh Raj',
    tagline: 'AI / Software Engineer',
    date: '06 November 2026',
    greeting: 'To whoever is hiring,',
    body: [
      'I design it, build it and ship it — LLM pipelines, full-stack products and the infrastructure in between.',
      'I am open to full-time roles and interesting freelance work. Mail rajharsh71018@gmail.com and I reply the same day.',
    ],
    closing: 'Sincerely,',
    signature: 'Harsh',
    signer: 'Harsh Raj',
    stamp: { text: 'Open to work', date: "Nov '26", color: '#D62828' },
  },
];

export default function Notes() {
  const root = useRef(null);

  useGSAP(() => {
    const head = SplitText.create('.notes__head', { type: 'lines,chars', linesClass: 'line-mask' });
    gsap.from(head.chars, {
      yPercent: 110, rotate: 6, stagger: 0.02, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: '.notes__head', start: 'top 85%' },
    });
    gsap.from('.notes__desk', {
      y: 80, autoAlpha: 0, duration: 1.2, ease: 'expo.out',
      scrollTrigger: { trigger: '.notes__desk', start: 'top 90%' },
    });
  }, { scope: root });

  return (
    <section className="notes" id="notes" ref={root} data-dark>
      <div className="notes__top">
        <div>
          <p className="mono eyebrow">( A NOTE FROM MY SIDE )</p>
          <h2 className="display notes__head">I WROTE YOU <em className="serif">a few notes.</em></h2>
        </div>
        <p className="notes__intro">Crumpled, a little honest, left on the desk for you. Hover a page to smooth it out — click to keep it open.</p>
      </div>
      <div className="notes__desk">
        <CrumpledPaperReveal sheets={SHEETS} height="min(88svh, 820px)" />
      </div>
    </section>
  );
}
