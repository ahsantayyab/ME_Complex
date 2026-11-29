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
        <div>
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
                <a className="btn" href="#walkthrough">Watch the Hall Film</a>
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
