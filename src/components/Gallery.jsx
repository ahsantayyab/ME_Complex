import { GALLERY } from '../data/content';
import useReducedMotion from '../hooks/useReducedMotion';

export default function Gallery({ onOpen }) {
  const rm = useReducedMotion();
  const tilt = (e) => {
    if (rm || e.pointerType !== 'mouse') return;
    const t = e.currentTarget, b = t.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    t.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(10px)`;
  };
  return (
    <section className="band galband" aria-label="Gallery">
      <div className="wrap">
        <p className="kick rv">Gallery</p>
        <h2 className="rv d1">A closer look</h2>
        <div className="gal">
          {GALLERY.map((g, i) => (
            <figure key={g.src} className={`tilt rv d${i % 3} ${g.cls}`} onPointerMove={tilt}
              onPointerLeave={(e) => (e.currentTarget.style.transform = '')}>
              <button onClick={() => onOpen(g.src, g.alt)} aria-label={`Enlarge: ${g.cap}`}>
                <img src={g.src} alt={g.alt} loading="lazy" />
              </button>
              <figcaption>{g.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
