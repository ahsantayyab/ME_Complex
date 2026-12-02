import { useEffect, useRef, useState } from 'react';
import { CONTACT } from '../data/content';
import { PauseIcon, PlayIcon, SoundIcon, WhatsAppIcon } from './Icons';
import useReducedMotion from '../hooks/useReducedMotion';

export default function Walkthrough() {
  const vid = useRef(null);
  const bgv = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [prog, setProg] = useState(0);
  const rm = useReducedMotion();

  // autoplay (muted) only while on screen
  useEffect(() => {
    const v = vid.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !rm) {
          v.play().then(() => setPlaying(true)).catch(() => {});
          bgv.current?.play().catch(() => {});
        } else {
          v.pause(); bgv.current?.pause(); setPlaying(false);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    const onTime = () => setProg(v.duration ? v.currentTime / v.duration : 0);
    v.addEventListener('timeupdate', onTime);
    return () => { io.disconnect(); v.removeEventListener('timeupdate', onTime); };
  }, [rm]);

  const toggle = () => {
    const v = vid.current;
    if (v.paused) { v.play().then(() => setPlaying(true)).catch(() => {}); bgv.current?.play().catch(() => {}); }
    else { v.pause(); bgv.current?.pause(); setPlaying(false); }
  };
  const toggleSound = () => { const v = vid.current; v.muted = !v.muted; setMuted(v.muted); if (v.paused) toggle(); };

  return (
    <section id="walkthrough" className="walk">
      <video ref={bgv} className="walkbg" src="video/hall-walkthrough.mp4" muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
      <div className="walkshade" />
      <div className="wrap walkin">
        <div className="walktx">
          <p className="kick rv">Hall film</p>
          <h2 className="rv d1">Walk through Mervi before you arrive</h2>
          <p className="lead rv d2">
            From the crystal chandeliers and gold-carved walls to the mirror aisle and the floral bridal stage —
            take a short walk through the hall exactly as your guests will see it.
          </p>
          <div className="hbtns rv d3">
            <a className="btn solid" href={`https://wa.me/${CONTACT.managerWhatsApp}?text=${encodeURIComponent('Assalam-o-Alaikum! I watched the Mervi hall film and would like to visit the hall.')}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Book a hall visit
            </a>
            <a className="btn" href="explore.html">Explore in 3D</a>
          </div>
        </div>
        <div className="phone rv d1">
          <video
            ref={vid}
            src="video/hall-walkthrough.mp4"
            poster="img/walkthrough-poster.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            onClick={toggle}
            aria-label="Video walkthrough of the Mervi Event Complex hall"
          />
          <div className="vctl">
            <button onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>{playing ? <PauseIcon /> : <PlayIcon />}</button>
            <div className="vbar"><i style={{ transform: `scaleX(${prog})` }} /></div>
            <button onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Mute'}><SoundIcon muted={muted} /></button>
          </div>
          {!playing && (
            <button className="bigplay" onClick={toggle} aria-label="Play hall film"><PlayIcon /></button>
          )}
        </div>
      </div>
    </section>
  );
}
