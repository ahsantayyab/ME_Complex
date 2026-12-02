import { useEffect, useRef } from 'react';
import { REELS } from '../data/content';
import { PlayIcon } from './Icons';

/** Short clips that play silently while on screen; tap to open with sound. */
export default function Reels({ onOpen }) {
  const strip = useRef(null);
  useEffect(() => {
    const vids = strip.current.querySelectorAll('video');
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }), { threshold: 0.5 });
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);
  const scroll = (d) => strip.current.scrollBy({ left: d * strip.current.clientWidth * 0.7, behavior: 'smooth' });

  return (
    <section className="band reels" aria-label="Hall clips">
      <div className="wrap">
        <div className="reelhead">
          <div><p className="kick rv">In motion</p><h2 className="rv d1">Moments from the hall</h2></div>
          <div className="reelnav">
            <button onClick={() => scroll(-1)} aria-label="Previous clips">←</button>
            <button onClick={() => scroll(1)} aria-label="Next clips">→</button>
          </div>
        </div>
      </div>
      <div className="reelstrip" ref={strip} tabIndex={0} onKeyDown={(e) => { if (e.key === 'ArrowRight') scroll(1); if (e.key === 'ArrowLeft') scroll(-1); }}>
        {REELS.map((r, i) => (
          <button key={r.src} className={`reel${r.wide ? ' wide' : ''}`} onClick={() => onOpen(REELS.map((x) => ({ type: 'video', src: x.src, poster: x.poster, alt: x.title })), i)} aria-label={`Play ${r.title} with sound`}>
            <video src={r.src} poster={r.poster} muted loop playsInline preload="none" />
            <span className="rt">{r.title}</span>
            <span className="rp"><PlayIcon /></span>
          </button>
        ))}
      </div>
    </section>
  );
}
