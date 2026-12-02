import { useState } from 'react';
import { GALLERY, GALLERY_CATS } from '../data/content';
import useReducedMotion from '../hooks/useReducedMotion';

export default function Gallery({ onOpen }) {
  const [cat, setCat] = useState('All');
  const rm = useReducedMotion();
  const items = cat === 'All' ? GALLERY : GALLERY.filter((g) => g.cat === cat);
  const tilt = (e) => {
    if (rm || e.pointerType !== 'mouse') return;
    const t = e.currentTarget, b = t.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    t.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateZ(8px)`;
    t.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
    t.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
  };
  return (
    <section id="gallery" className="band galband" aria-label="Gallery">
      <div className="wrap">
        <div className="galhead">
          <div><p className="kick rv">Gallery</p><h2 className="rv d1">A closer look at Mervi</h2></div>
          <div className="chips rv d2" role="tablist" aria-label="Filter photos">
            {GALLERY_CATS.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
        </div>
        <div className="masonry" key={cat}>
          {items.map((g, i) => (
            <figure key={g.src} className="tile" style={{ animationDelay: `${i * 0.05}s` }} onPointerMove={tilt}
              onPointerLeave={(e) => (e.currentTarget.style.transform = '')}>
              <button onClick={() => onOpen(items.map((x) => ({ type: 'img', src: x.src, alt: x.alt, cap: x.cap })), i)} aria-label={`Enlarge: ${g.cap}`}>
                <img src={g.src} alt={g.alt} loading="lazy" />
              </button>
              <figcaption><span>{g.cat}</span>{g.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
