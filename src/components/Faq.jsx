import { useRef } from 'react';
import { gsap, useGSAP, SplitText } from '../gsap.js';
import { faqs } from '../data.js';

/** Sticky "BEFORE YOU ASK..." on the left, every answer open in a two-column grid. */
export default function Faq() {
  const root = useRef(null);

  useGSAP(() => {
    const head = SplitText.create('.faq__head', { type: 'chars' });
    gsap.from(head.chars, {
      yPercent: 100, autoAlpha: 0, rotateX: -90, transformOrigin: '50% 100%',
      stagger: 0.03, duration: 0.9, ease: 'back.out(1.7)',
      scrollTrigger: { trigger: '.faq__head', start: 'top 85%' },
    });
    gsap.utils.toArray('.faq__item').forEach((item, i) => {
      gsap.from(item, {
        y: 60, autoAlpha: 0, duration: 0.9, delay: (i % 2) * 0.1, ease: 'expo.out',
        scrollTrigger: { trigger: item, start: 'top 88%' },
      });
    });
  }, { scope: root });

  return (
    <section className="faq" id="faq" ref={root}>
      <div className="faq__side">
        <h2 className="display faq__head">BEFORE<br />YOU<br />ASK<em className="serif">...</em></h2>
      </div>
      <ol className="faq__grid">
        {faqs.map(([q, a], i) => (
          <li className="faq__item" key={q} data-cursor="ASKED">
            <span className="mono faq__n">0{i + 1}</span>
            <h3 className="faq__title">{q}</h3>
            <p className="faq__ans">{a}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
