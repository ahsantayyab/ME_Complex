import { useEffect, useRef } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';

export default function Quote() {
  const sec = useRef(null), bg = useRef(null);
  const rm = useReducedMotion();
  useEffect(() => {
    if (rm) return;
    const onScroll = () => {
      const r = sec.current.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom > 0 && r.top < vh) bg.current.style.transform = `translate3d(0,${(r.top - vh / 2) * -0.18}px,0)`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [rm]);
  return (
    <section className="quote" ref={sec} aria-label="Our promise">
      <div className="qbg" ref={bg} />
      <blockquote className="rv">
        “Every detail, handled with care — so your family can simply celebrate.”
        <cite>MERVI EVENT COMPLEX · TALAGANG</cite>
      </blockquote>
    </section>
  );
}
