import { useEffect, useRef } from 'react';
import { OCCASIONS } from '../data/content';
import useReducedMotion from '../hooks/useReducedMotion';

export default function Occasions() {
  const sec = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  const rm = useReducedMotion();

  useEffect(() => {
    if (rm) return;
    let tick = false;
    const update = () => {
      tick = false;
      const s = sec.current, t = track.current;
      if (!s || !t) return;
      const r = s.getBoundingClientRect();
      const total = s.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      const max = Math.max(0, t.scrollWidth - window.innerWidth);
      t.style.transform = `translate3d(${-p * max}px,0,0)`;
      bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', update); };
  }, [rm]);

  return (
    <section id="occasions" ref={sec} className={rm ? 'still' : ''} aria-label="Occasions we host">
      <div className="pin">
        <div className="pinhead">
          <div>
            <p className="kick">Every occasion</p>
            <h2>One venue, every chapter</h2>
          </div>
          <div className="prog"><i ref={bar} /></div>
        </div>
        <div className="track" ref={track}>
          {OCCASIONS.map((o) => (
            <article className="occ" key={o.title}>
              <div className="im" style={{ backgroundImage: `url(${o.img})`, backgroundPosition: o.pos }} />
              <div className="tx">
                <span className="n">{o.n}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
