import { useRef } from 'react';
import { gsap } from '../gsap.js';

/** Link whose label scrambles through glyphs on hover. */
export default function ScrambleLink({ children, className = '', ...rest }) {
  const label = useRef(null);
  const text = typeof children === 'string' ? children : '';

  const run = () => {
    if (!text) return;
    gsap.to(label.current, {
      duration: 0.6,
      scrambleText: { text, chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*/<>', speed: 0.6, revealDelay: 0.1 },
      overwrite: true,
    });
  };

  return (
    <a className={className} onMouseEnter={run} onFocus={run} {...rest}>
      <span ref={label}>{children}</span>
    </a>
  );
}
