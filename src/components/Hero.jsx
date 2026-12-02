import { useEffect, useRef } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';
import { CONTACT } from '../data/content';
import { WhatsAppIcon } from './Icons';

export default function Hero({ ready }) {
  const bg = useRef(null);
  const cv = useRef(null);
  const rm = useReducedMotion();

  // parallax background
  useEffect(() => {
    if (rm) return;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2 && bg.current) bg.current.style.translate = `0 ${y * 0.32}px`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [rm]);

  // 3D depth: background, dust and title move in different layers with the cursor
  useEffect(() => {
    if (rm) return;
    const h = bg.current?.parentElement;
    let raf, tx = 0, ty = 0, x = 0, y = 0;
    const move = (e) => { tx = e.clientX / window.innerWidth - 0.5; ty = e.clientY / window.innerHeight - 0.5; };
    const loop = () => {
      raf = requestAnimationFrame(loop);
      x += (tx - x) * 0.06; y += (ty - y) * 0.06;
      h.style.setProperty('--mx', x.toFixed(4));
      h.style.setProperty('--my', y.toFixed(4));
    };
    window.addEventListener('pointermove', move);
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); };
  }, [rm]);

  // gold dust particles
  useEffect(() => {
    if (rm) return;
    const c = cv.current;
    const ctx = c.getContext('2d');
    let W, H, P = [], raf, visible = true;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = () => {
      W = c.width = c.offsetWidth * dpr;
      H = c.height = c.offsetHeight * dpr;
      P = Array.from({ length: Math.round(Math.min(90, W / 18)) }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.6 + 0.4) * dpr,
        v: Math.random() * 0.35 + 0.1, a: Math.random() * Math.PI * 2
      }));
    };
    size();
    window.addEventListener('resize', size);
    const io = new IntersectionObserver((e) => (visible = e[0].isIntersecting));
    io.observe(c);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of P) {
        p.y -= p.v * dpr; p.a += 0.02; p.x += Math.sin(p.a) * 0.3;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        ctx.globalAlpha = 0.35 + Math.sin(p.a) * 0.3;
        ctx.fillStyle = '#f1d79c';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      }
    };
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); io.disconnect(); };
  }, [rm]);

  return (
    <header id="home" className={`hero${ready ? ' ready' : ''}`}>
      <div className="hbg" ref={bg} />
      <div className="hshade" />
      <canvas className="dust" ref={cv} />
      <div className="hin">
        <p className="addr">Rawalpindi Road, Near ADC<br />Talagang, Pakistan</p>
        <div className="hlayer">
          <p className="hpre">Wedding &amp; Event Venue · Talagang</p>
          <h1 className="hname" aria-label="Mervi">
            {'Mervi'.split('').map((ch, i) => (
              <span key={i} style={{ transitionDelay: `${1.25 + i * 0.09}s` }}>{ch}</span>
            ))}
          </h1>
          <div className="hsub">
            {['Weddings', 'Mehndi', 'Baraat', 'Walima', 'Special Events'].map((w, i) => (
              <span key={w}>{i > 0 && <b>·</b>}{w}</span>
            ))}
          </div>
          <div className="hfoot">
            <div className="glass">
              Your perfect venue for every special occasion — an elegant hall, premium services and professional management, all under one roof in Talagang.
              <div className="hbtns">
                <a className="btn solid" href="#book">Check Availability</a>
                <a className="btn" href="explore.html">Enter 3D Walkthrough</a>
              </div>
            </div>
            <div className="glass r">
              <span className="glabel">Speak to the hall manager</span>
              <a className="gphone" href={`tel:${CONTACT.managerTel}`}>{CONTACT.managerDisplay}</a>
              <a className="glink" href={`https://wa.me/${CONTACT.managerWhatsApp}`} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="scrollcue" />
    </header>
  );
}
