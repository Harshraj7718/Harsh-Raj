import { useRef } from 'react';
import { gsap, useGSAP, SplitText, isTouch } from '../gsap.js';
import { experience } from '../data.js';

function Point({ parts }) {
  // parts: [plain, bold?, plain?]
  return (
    <li>
      {parts[0]}
      {parts[1] && <b>{parts[1]}</b>}
      {parts[2]}
    </li>
  );
}

export default function Experience() {
  const root = useRef(null);

  useGSAP(() => {
    const head = SplitText.create('.exp__head', { type: 'lines,chars', linesClass: 'line-mask' });
    gsap.from(head.chars, {
      yPercent: 110, rotate: 8, stagger: 0.018, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: '.exp__head', start: 'top 85%' },
    });

    gsap.utils.toArray('.exp__item').forEach((row) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 85%' } });
      tl.from(row.querySelector('.exp__rule'), { scaleX: 0, duration: 1.2, ease: 'expo.inOut' })
        .from(row.querySelectorAll('.exp__meta span, .exp__body h3, .exp__stack'), { y: 40, autoAlpha: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out' }, 0.2)
        .from(row.querySelectorAll('.exp__body li'), { x: -30, autoAlpha: 0, stagger: 0.06, duration: 0.7, ease: 'power3.out' }, 0.45);
    });
  }, { scope: root });

  // directional fill — sweeps in from whichever edge the pointer entered
  const edge = (e, el) => {
    const r = el.getBoundingClientRect();
    return e.clientY - r.top < r.height / 2 ? 'top' : 'bottom';
  };
  const enter = (e) => {
    if (isTouch()) return;
    const el = e.currentTarget;
    const fill = el.querySelector('.exp__fill');
    gsap.set(fill, { transformOrigin: `center ${edge(e, el)}` });
    gsap.to(fill, { scaleY: 1, duration: 0.55, ease: 'expo.out', overwrite: true });
    el.classList.add('is-hot');
  };
  const leave = (e) => {
    if (isTouch()) return;
    const el = e.currentTarget;
    const fill = el.querySelector('.exp__fill');
    gsap.set(fill, { transformOrigin: `center ${edge(e, el)}` });
    gsap.to(fill, { scaleY: 0, duration: 0.45, ease: 'expo.out', overwrite: true });
    el.classList.remove('is-hot');
  };

  return (
    <section className="exp" id="experience" ref={root}>
      <p className="mono eyebrow">( EXPERIENCE &amp; EDUCATION )</p>
      <h2 className="display exp__head">WHERE I PUT<br />IN THE <em className="serif">hours.</em></h2>
      <ol className="exp__list">
        {experience.map((x) => (
          <li className="exp__item" key={x.org} onMouseEnter={enter} onMouseLeave={leave}>
            <span className="exp__rule" aria-hidden="true" />
            <span className="exp__fill" aria-hidden="true" />
            <div className="exp__meta mono"><span>{x.when}</span><span>{x.where}</span></div>
            <div className="exp__body">
              <h3>{x.role} <em>@ {x.org}</em></h3>
              <p className="exp__stack mono">{x.stack}</p>
              <ul>{x.points.map((p, i) => <Point key={i} parts={p} />)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
