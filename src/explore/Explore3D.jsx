import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { CONTACT, STATIONS } from '../data/content';
import { PhoneIcon, PlayIcon, PauseIcon, WhatsAppIcon } from '../components/Icons';

/*
 * Full-screen 3D walkthrough of Mervi Event Complex.
 * Each stop is a curved, wrap-around photo wall placed along a corridor in 3D space.
 * Scrolling flies the camera forward through each wall into the next room;
 * dragging (mouse or finger) looks left and right around the room.
 */

const R = 10; // radius of each curved photo wall
const D = 26; // distance between stops
const L = 1.75; // arc of each wall in radians (~100°)
const ASP = 16 / 9; // photo aspect
const H = (R * L) / ASP; // wall height
const FOV = 52;
const N = STATIONS.length;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function Explore3D() {
  const host = useRef(null);
  const engine = useRef({});
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [hint, setHint] = useState(true);
  const [auto, setAuto] = useState(false);
  const [webgl] = useState(hasWebGL);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const goTo = useCallback((i) => {
    const idx = clamp(i, 0, N - 1);
    window.scrollTo({ top: idx * window.innerHeight, behavior: reduced ? 'auto' : 'smooth' });
  }, [reduced]);

  /* ---------------- three.js scene ---------------- */
  useEffect(() => {
    if (!webgl) { setReady(true); return; }
    const el = host.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07070b);
    scene.fog = new THREE.Fog(0x07070b, 16, 58);
    const cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);

    // texture size by screen
    const big = window.innerWidth > 900 && !/Mobi|Android/i.test(navigator.userAgent);
    const manager = new THREE.LoadingManager();
    manager.onProgress = (_u, done, total) => setLoaded(Math.round((done / total) * 100));
    manager.onLoad = () => setReady(true);
    const loader = new THREE.TextureLoader(manager);

    // vertical alpha gradient for the floor reflections
    const gc = document.createElement('canvas');
    gc.width = 4; gc.height = 256;
    const gx = gc.getContext('2d');
    const grad = gx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#000'); grad.addColorStop(0.55, '#111'); grad.addColorStop(1, '#fff');
    gx.fillStyle = grad; gx.fillRect(0, 0, 4, 256);
    const fadeTex = new THREE.CanvasTexture(gc);

    const T0 = Math.PI - L / 2;
    const wallGeo = new THREE.CylinderGeometry(R, R, H, 96, 1, true, T0, L);
    const gold = 0xd9b46a;

    const walls = STATIONS.map((s, i) => {
      const g = new THREE.Group();
      g.position.set(0, 0, -i * D);
      const tex = loader.load(`img/${big ? 'hd/' : ''}${s.img}.jpg`);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.repeat.x = -1;
      tex.offset.x = 1;
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

      const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, transparent: true });
      const wall = new THREE.Mesh(wallGeo, mat);
      g.add(wall);

      // polished-floor reflection
      const rmat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, transparent: true, opacity: 0.22, alphaMap: fadeTex, depthWrite: false });
      const refl = new THREE.Mesh(wallGeo, rmat);
      refl.scale.y = -1;
      refl.position.y = -H - 0.04;
      g.add(refl);

      // thin gold frame along the wall edges
      const pts = (y) => Array.from({ length: 65 }, (_, k) => {
        const th = T0 + (L * k) / 64;
        return new THREE.Vector3(Math.sin(th) * (R - 0.03), y, Math.cos(th) * (R - 0.03));
      });
      const lmat = new THREE.LineBasicMaterial({ color: gold, transparent: true, opacity: 0.85 });
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts(H / 2 + 0.06)), lmat));
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts(-H / 2 - 0.06)), lmat));

      scene.add(g);
      return { g, mat, rmat, lmat };
    });

    // floating gold dust along the whole corridor
    const dot = document.createElement('canvas');
    dot.width = dot.height = 64;
    const dx = dot.getContext('2d');
    const rg = dx.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, 'rgba(255,240,200,1)'); rg.addColorStop(0.35, 'rgba(241,215,156,.55)'); rg.addColorStop(1, 'rgba(241,215,156,0)');
    dx.fillStyle = rg; dx.fillRect(0, 0, 64, 64);
    const PN = 1400, pos = new Float32Array(PN * 3);
    for (let i = 0; i < PN; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * H * 1.3;
      pos[i * 3 + 2] = 8 - Math.random() * (N * D + 10);
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(pg, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(dot), color: 0xf1d79c, size: 0.08, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(dust);

    /* ---- state ---- */
    const st = { t: 0, tt: 0, yaw: 0, tYaw: 0, pitch: 0, tPitch: 0, px: 0, py: 0, drag: null, maxYaw: 0, stop: -1, visible: true };
    engine.current.st = st;

    const limits = () => {
      const hf = Math.atan(Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.aspect);
      st.maxYaw = Math.max(0, L / 2 - hf - 0.01);
    };
    const size = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      cam.aspect = window.innerWidth / window.innerHeight;
      cam.fov = FOV;
      // on tall phone screens lift the scene so the photo sits above the caption card
      const w = window.innerWidth, h = window.innerHeight;
      if (h > w * 1.2) cam.setViewOffset(w, h, 0, h * 0.11, w, h); else cam.clearViewOffset();
      cam.updateProjectionMatrix();
      limits();
    };
    size();
    window.addEventListener('resize', size);

    const onScroll = () => { st.tt = clamp(window.scrollY / window.innerHeight, 0, N - 1); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const isUI = (e) => e.target.closest && e.target.closest('button,a,.ui-card,.rail');
    const down = (e) => {
      if (isUI(e)) return;
      st.drag = { x: e.clientX, y: e.clientY, yaw: st.tYaw, pitch: st.tPitch };
      document.body.classList.add('dragging');
      setHint(false);
    };
    const move = (e) => {
      st.px = (e.clientX / window.innerWidth - 0.5) * 2;
      st.py = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!st.drag) return;
      st.tYaw = st.drag.yaw + (e.clientX - st.drag.x) * 0.0034;
      st.tPitch = st.drag.pitch + (e.clientY - st.drag.y) * 0.0018;
    };
    const up = () => { st.drag = null; document.body.classList.remove('dragging'); };
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    const vis = () => (st.visible = !document.hidden);
    document.addEventListener('visibilitychange', vis);

    const clock = new THREE.Clock();
    let raf;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!st.visible) return;
      const dt = Math.min(0.1, clock.getDelta());
      const time = clock.elapsedTime;
      const k = (r) => 1 - Math.pow(1 - r, dt * 60); // frame-rate independent easing

      st.t += (st.tt - st.t) * (reduced ? 1 : k(0.075));
      const stop = Math.round(st.t);
      if (stop !== st.stop) {
        st.stop = stop;
        st.tYaw = 0; st.tPitch = 0;
        setActive(stop);
      }

      // looking around: drag + gentle cursor parallax, limited to the photo edges
      const mp = Math.max(0, H / 2 / R - Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))) + 0.02;
      st.tYaw = clamp(st.tYaw, -st.maxYaw, st.maxYaw);
      st.tPitch = clamp(st.tPitch, -mp, mp);
      const par = st.drag || reduced ? 0 : 1;
      const wantYaw = clamp(st.tYaw - st.px * 0.06 * par, -st.maxYaw, st.maxYaw);
      const wantPitch = clamp(st.tPitch - st.py * 0.025 * par, -mp, mp);
      st.yaw += (wantYaw - st.yaw) * k(0.08);
      st.pitch += (wantPitch - st.pitch) * k(0.08);

      // camera flies forward through each wall into the next room
      const bob = reduced ? 0 : Math.sin(time * 0.8) * 0.04;
      cam.position.set(0, bob, -st.t * D);
      cam.rotation.set(st.pitch, st.yaw, 0, 'YXZ');

      walls.forEach((w, i) => {
        const rel = st.t - i;
        const dist = R - rel * D; // camera distance to this wall
        const o = rel < -1.6 ? 0 : clamp((dist - 0.6) / 3.6, 0, 1);
        w.g.visible = o > 0.001;
        w.mat.opacity = o;
        w.rmat.opacity = 0.22 * o;
        w.lmat.opacity = 0.85 * o;
      });
      dust.rotation.z = Math.sin(time * 0.05) * 0.02;
      dust.position.y = Math.sin(time * 0.25) * 0.15;

      renderer.render(scene, cam);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      document.removeEventListener('visibilitychange', vis);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [webgl, reduced]);

  /* ---------------- keyboard ---------------- */
  useEffect(() => {
    const k = (e) => {
      const st = engine.current.st;
      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); goTo(active + 1); setAuto(false); }
      else if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); goTo(active - 1); setAuto(false); }
      else if (e.key === 'ArrowLeft' && st) { st.tYaw += 0.15; setHint(false); }
      else if (e.key === 'ArrowRight' && st) { st.tYaw -= 0.15; setHint(false); }
      else if (e.key === 'Home') goTo(0);
      else if (e.key === 'End') goTo(N - 1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [active, goTo]);

  /* ---------------- auto tour ---------------- */
  useEffect(() => {
    if (!auto) return;
    if (active >= N - 1) { setAuto(false); return; }
    const t = setTimeout(() => goTo(active + 1), 5200);
    const stop = () => setAuto(false);
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('wheel', stop); window.removeEventListener('touchstart', stop); };
  }, [auto, active, goTo]);

  useEffect(() => {
    const off = () => setHint(false);
    const t = setTimeout(off, 9000);
    window.addEventListener('wheel', off, { passive: true, once: true });
    return () => { clearTimeout(t); window.removeEventListener('wheel', off); };
  }, []);

  const s = STATIONS[active];
  const last = active === N - 1;
  const waMsg = encodeURIComponent('Assalam-o-Alaikum! I explored the Mervi Event Complex 3D walkthrough and would like to book / visit the hall.');

  return (
    <>
      <div className="stage" ref={host} aria-hidden="true">
        {!webgl && (
          <div className="fallback" style={{ backgroundImage: `url(img/${s.img}.jpg)` }} />
        )}
      </div>

      <div className={`loading${ready ? ' done' : ''}`}>
        <div className="lmono"><span>M</span></div>
        <p>Preparing your walkthrough… {loaded}%</p>
        <div className="lbar"><i style={{ transform: `scaleX(${loaded / 100})` }} /></div>
      </div>

      <header className="ui-top">
        <a className="ui-brand" href="./index.html" aria-label="Back to Mervi Event Complex website">
          <span className="arrow">←</span> Mervi <small>EVENT COMPLEX</small>
        </a>
        <div className="ui-actions">
          <button className="ui-btn" onClick={() => { if (last) goTo(0); setAuto((a) => !a); }} aria-pressed={auto}>
            {auto ? <PauseIcon /> : <PlayIcon />} {auto ? 'Pause tour' : 'Auto tour'}
          </button>
          <a className="ui-btn solid" href={`https://wa.me/${CONTACT.managerWhatsApp}?text=${waMsg}`} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> <span className="hide-sm">Book this hall</span><span className="show-sm">Book</span>
          </a>
        </div>
        <div className="ui-progress"><i style={{ transform: `scaleX(${(active + 1) / N})` }} /></div>
      </header>

      <nav className="rail" aria-label="Walkthrough stops">
        {STATIONS.map((x, i) => (
          <button key={x.img} className={i === active ? 'on' : ''} onClick={() => { setAuto(false); goTo(i); }} aria-label={`Go to ${x.title}`} aria-current={i === active}>
            <span className="rl">{x.title}</span><span className="rd" />
          </button>
        ))}
      </nav>

      <section className="ui-card" key={active} aria-live="polite">
        <p className="ui-sub">Stop {active + 1} of {N} · {s.sub}</p>
        <h1>{s.title}</h1>
        <p className="ui-text">{s.text}</p>
        {last ? (
          <div className="ui-cta">
            <a className="ui-btn solid" href={`https://wa.me/${CONTACT.managerWhatsApp}?text=${waMsg}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp the Manager</a>
            <a className="ui-btn" href={`tel:${CONTACT.managerTel}`}><PhoneIcon /> {CONTACT.managerDisplay}</a>
            <button className="ui-btn" onClick={() => goTo(0)}>↺ Walk again</button>
          </div>
        ) : (
          <div className="ui-nav">
            <button className="ui-btn" onClick={() => { setAuto(false); goTo(active - 1); }} disabled={active === 0} aria-label="Previous stop">↑ Back</button>
            <button className="ui-btn solid" onClick={() => { setAuto(false); goTo(active + 1); }} aria-label="Next stop">Walk forward ↓</button>
          </div>
        )}
      </section>

      <div className={`ui-hint${hint && ready ? '' : ' off'}`}>
        <span className="mouse"><i /></span> Scroll to walk forward · Drag to look around
      </div>

      {/* scroll track: one screen per stop */}
      <div className="track3d" aria-hidden="true">
        {STATIONS.map((x) => <div key={x.img} className="snap" />)}
      </div>
    </>
  );
}
