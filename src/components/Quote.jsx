import { useRef } from 'react';
import { gsap, useGSAP, SplitText } from '../gsap.js';

export default function Quote() {
  const root = useRef(null);

  useGSAP(() => {
    // words light up one-by-one as you scroll through the quote
    const split = SplitText.create('.quote__text', { type: 'words', wordsClass: 'qw' });
    gsap.fromTo(split.words,
      { opacity: 0.12, y: 12, rotate: -2 },
      {
        opacity: 1, y: 0, rotate: 0, stagger: 0.08, ease: 'none',
        scrollTrigger: { trigger: '.quote__text', start: 'top 80%', end: 'bottom 45%', scrub: 0.5 },
      });

    gsap.fromTo('.quote__cite', { autoAlpha: 0, x: -30 }, {
      autoAlpha: 1, x: 0, duration: 0.8, ease: 'expo.out',
      scrollTrigger: { trigger: '.quote__cite', start: 'top 90%' },
    });

    // polaroid parallax: drifts up & straightens as you scroll
    gsap.fromTo('.polaroid', { yPercent: 25, rotate: 14 }, {
      yPercent: -20, rotate: 3, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
    });
    gsap.fromTo('.polaroid img', { scale: 1.25 }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
    });
    gsap.from('.squiggles path', {
      strokeDashoffset: 60, ease: 'none',
      scrollTrigger: { trigger: '.squiggles', start: 'top 95%', end: 'top 60%', scrub: true },
    });
  }, { scope: root });

  return (
    <section className="quote" id="about" ref={root}>
      <div>
        <blockquote className="quote__text marker">
          “ship it. break it. fix it. ship it again. that's not a process — that's a lifestyle.”
        </blockquote>
        <cite className="quote__cite marker">— me, at 2am, mid-deploy</cite>
      </div>
      <figure className="polaroid" data-cursor="HEY">
        <div className="polaroid__img"><img src="/assets/harsh-night.jpg" alt="Harsh sitting on a sea-facing wall at night with the city skyline behind" loading="lazy" /></div>
        <figcaption className="marker">off-duty mode</figcaption>
      </figure>
      <svg className="squiggles" viewBox="0 0 800 60" aria-hidden="true">
        <path d="M40 30 l6 -8 l6 16 l6 -16 l6 8" />
        <path d="M380 34 l5 -6 l5 12 l5 -12 l5 6" />
        <path d="M720 26 l6 -8 l6 16 l6 -16 l6 8 l6 -8" />
      </svg>
    </section>
  );
}
