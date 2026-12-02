import { useEffect, useRef } from 'react';
import { STATIONS } from '../data/content';
import useReducedMotion from '../hooks/useReducedMotion';

/** A slowly turning 3D ring of the venue's spaces; drag to spin, click to enter the walkthrough. */
const clamp01 = (v) => Math.max(0, Math.min(1, v));

export default function Ring3D() {
  const ring = useRef(null);
  const wrap = useRef(null);
  const rm = useReducedMotion();

  useEffect(() => {
    const el = ring.current, w = wrap.current;
    let angle = 0, vel = rm ? 0 : 0.06, drag = null, raf, visible = false, tilt = 0;
    const n = STATIONS.length, step = 360 / n;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(w);
    const down = (e) => { drag = { x: e.clientX, a: angle, t: performance.now() }; w.classList.add('dragging'); w.classList.remove('moved'); };
    const move = (e) => {
      if (!drag) { const b = w.getBoundingClientRect(); tilt = clamp01((e.clientY - b.top) / b.height) * -4 + 2; return; }
      if (Math.abs(e.clientX - drag.x) > 6) w.classList.add('moved');
      const na = drag.a + (e.clientX - drag.x) * 0.25;
      vel = (na - angle) * 0.5; angle = na;
    };
    const up = () => { if (!drag) return; drag = null; w.classList.remove('dragging'); if (Math.abs(vel) < 0.04 && !rm) vel = 0.06; };
    w.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      if (!drag) { angle += vel; vel += ((rm ? 0 : 0.06) - vel) * 0.02; }
      el.style.transform = `translateZ(calc(var(--r) * -1)) rotateX(${tilt}deg) rotateY(${angle}deg)`;
      const front = ((-angle % 360) + 360) % 360;
      el.querySelectorAll('.rc').forEach((c, i) => {
        let d = Math.abs(((i * step - front + 540) % 360) - 180);
        c.style.opacity = String(Math.max(0.28, 1 - d / 200));
      });
    };
    loop();
    return () => { cancelAnimationFrame(raf); io.disconnect(); w.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
  }, [rm]);

  return (
    <section className="ringsec" id="experience3d">
      <div className="wrap ringhead">
        <div>
          <p className="kick rv">New · 3D Experience</p>
          <h2 className="rv d1">Walk through the whole complex in 3D</h2>
        </div>
        <div className="rv d2">
          <p className="lead">From the forecourt and grand lobby to the gold-carved hall, the bridal stages and the family lounge — scroll to walk forward, drag to look around.</p>
          <div className="hbtns"><a className="btn solid" href="explore.html">Enter the 3D Walkthrough →</a></div>
        </div>
      </div>
      <div className="ringwrap" ref={wrap}>
        <div className="ring" ref={ring} style={{ '--n': STATIONS.length }}>
          {STATIONS.map((s, i) => (
            <a key={s.img} className="rc" href="explore.html" draggable="false"
              style={{ transform: `rotateY(${(360 / STATIONS.length) * i}deg) translateZ(var(--r))` }}
              onClick={(e) => wrap.current.classList.contains('moved') && e.preventDefault()}>
              <img src={`img/${s.img}.jpg`} alt={s.title} loading="lazy" draggable="false" />
              <span>{s.title}</span>
            </a>
          ))}
        </div>
        <div className="ringfloor" />
      </div>
    </section>
  );
}
