import { useEffect, useRef } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';

export default function About() {
  const img = useRef(null);
  const rm = useReducedMotion();
  useEffect(() => {
    if (rm) return;
    const onScroll = () => {
      const el = img.current;
      if (!el) return;
      const b = el.parentElement.getBoundingClientRect();
      const vh = window.innerHeight;
      if (b.bottom > 0 && b.top < vh) el.style.transform = `translate3d(0,${(b.top + b.height / 2 - vh / 2) * -0.12}px,0)`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [rm]);

  return (
    <section id="hall" className="band">
      <div className="wrap about">
        <div className="frame rv">
          <img ref={img} src="img/hall-chandeliers.jpg" alt="Mervi hall interior with crystal chandeliers, gold-carved walls and banquet seating" loading="lazy" />
        </div>
        <div>
          <p className="kick rv">The Hall</p>
          <h2 className="rv d1">Where Talagang celebrates its most precious moments</h2>
          <p className="lead rv d2">
            Step inside a hall dressed in ivory and gold: hand-carved gilded walls, cascading crystal chandeliers,
            draped silk ceilings and mirror-polished marble floors. Ivory and black velvet seating, gold-framed glass
            tables and a floral bridal stage set the scene for your family's biggest day.
          </p>
          <div className="pillars rv d3">
            <div><b>Elegant Hall</b><span>Royal gold-and-ivory interiors</span></div>
            <div><b>Premium Services</b><span>Catering, décor, sound &amp; more</span></div>
            <div><b>Professional Management</b><span>A dedicated team for your event</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
