import { useEffect } from 'react';

/** Full-screen viewer for photos and clips, with previous / next. */
export default function Lightbox({ box, setBox }) {
  const close = () => setBox(null);
  const go = (d) => setBox((b) => ({ ...b, i: (b.i + d + b.items.length) % b.items.length }));
  useEffect(() => {
    if (!box) return;
    const k = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [box]);
  if (!box) return null;
  const it = box.items[box.i];
  const many = box.items.length > 1;
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Viewer" onClick={(e) => e.target === e.currentTarget && close()}>
      <button className="lbx" onClick={close} aria-label="Close">×</button>
      {many && <button className="lbn prev" onClick={() => go(-1)} aria-label="Previous">‹</button>}
      <figure key={box.i}>
        {it.type === 'video'
          ? <video src={it.src} poster={it.poster} controls autoPlay playsInline loop />
          : <img src={it.src} alt={it.alt} />}
        <figcaption>{it.cap || it.alt}{many && <span>{box.i + 1} / {box.items.length}</span>}</figcaption>
      </figure>
      {many && <button className="lbn next" onClick={() => go(1)} aria-label="Next">›</button>}
    </div>
  );
}
