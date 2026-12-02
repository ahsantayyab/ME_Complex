import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SPOTS } from '../data/content';
import useReducedMotion from '../hooks/useReducedMotion';

/**
 * Interactive 3D view of the hall: the wide hall photo is wrapped on the inside
 * of a curved wall; visitors drag to look around and tap hotspots to zoom in.
 */
export default function Tour3D() {
  const stage = useRef(null);
  const spotEls = useRef([]);
  const api = useRef({});
  const [card, setCard] = useState(null);
  const [active, setActive] = useState(null);
  const [hint, setHint] = useState(true);
  const rm = useReducedMotion();

  useEffect(() => {
    const el = stage.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      return; // no WebGL: the CSS background photo stays visible
    }
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0a08);
    const cam = new THREE.PerspectiveCamera(42, 1, 0.1, 100);

    const R = 10, L = 2.45, ASP = 1358 / 504, HH = (R * L) / ASP, T0 = Math.PI - L / 2;
    const tex = new THREE.TextureLoader().load('img/hall-panorama.jpg', () => el.classList.add('loaded'));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.repeat.x = -1;
    tex.offset.x = 1;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    scene.add(new THREE.Mesh(
      new THREE.CylinderGeometry(R, R, HH, 96, 1, true, T0, L),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide })
    ));

    // drifting gold dust
    const dot = document.createElement('canvas');
    dot.width = dot.height = 64;
    const g = dot.getContext('2d');
    const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, 'rgba(255,240,200,1)');
    rg.addColorStop(0.35, 'rgba(241,215,156,.6)');
    rg.addColorStop(1, 'rgba(241,215,156,0)');
    g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
    const N = 500, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = T0 + Math.random() * L, r = 2 + Math.random() * 7;
      pos[i * 3] = Math.sin(a) * r; pos[i * 3 + 1] = (Math.random() - 0.5) * HH; pos[i * 3 + 2] = Math.cos(a) * r;
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({
      map: new THREE.CanvasTexture(dot), color: 0xf1d79c, size: 0.09, transparent: true,
      opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    scene.add(pts);

    const spots = SPOTS.map((s) => {
      const th = T0 + L * (1 - s.u);
      return { ...s, p: new THREE.Vector3(Math.sin(th) * R * 0.98, HH / 2 - s.v * HH, Math.cos(th) * R * 0.98), yaw: -(L * (0.5 - s.u)) };
    });

    let yaw = 0, pitch = 0, tYaw = 0, tPitch = 0, fov = 42, tFov = 42, maxYaw = 0;
    let drag = null, lastIn = -1e9, visible = false, raf, focused = false;
    const limits = () => {
      const hf = Math.atan(Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.aspect);
      maxYaw = Math.max(0, L / 2 - hf - 0.02);
    };
    const size = () => {
      renderer.setSize(el.clientWidth, el.clientHeight, false);
      cam.aspect = el.clientWidth / el.clientHeight;
      cam.updateProjectionMatrix();
      limits();
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);

    api.current.focus = (i) => {
      lastIn = performance.now();
      if (i < 0) { tYaw = 0; tPitch = 0; tFov = 42; focused = false; return; }
      const s = spots[i];
      tYaw = s.yaw; tPitch = (0.5 - s.v) * 0.35; tFov = 32; focused = true;
    };

    const down = (e) => {
      if (e.target.closest('.hs,.tcard')) return;
      drag = { x: e.clientX, y: e.clientY, yaw: tYaw, pitch: tPitch };
      el.classList.add('dragging');
      el.setPointerCapture(e.pointerId);
      lastIn = performance.now();
      setHint(false);
    };
    const move = (e) => {
      if (!drag) return;
      const k = cam.fov / 42;
      tYaw = drag.yaw + (e.clientX - drag.x) * 0.0032 * k;
      tPitch = drag.pitch + (e.clientY - drag.y) * 0.002 * k;
    };
    const up = () => { drag = null; el.classList.remove('dragging'); };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.05 });
    io.observe(el);

    const pv = new THREE.Vector3();
    const clock = new THREE.Clock();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = clock.getElapsedTime();
      if (!drag && !rm && !focused && performance.now() - lastIn > 8000) tYaw = Math.sin(t * 0.18) * maxYaw * 0.85;
      const mp = Math.max(0, HH / 2 / R - Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))) * 0.9;
      tYaw = Math.max(-maxYaw, Math.min(maxYaw, tYaw));
      tPitch = Math.max(-mp, Math.min(mp, tPitch));
      yaw += (tYaw - yaw) * 0.07; pitch += (tPitch - pitch) * 0.07; fov += (tFov - fov) * 0.06;
      if (Math.abs(cam.fov - fov) > 0.01) { cam.fov = fov; cam.updateProjectionMatrix(); limits(); }
      cam.rotation.set(pitch, yaw, 0, 'YXZ');
      pts.rotation.y = t * 0.01;
      pts.position.y = Math.sin(t * 0.3) * 0.1;
      renderer.render(scene, cam);
      const w = el.clientWidth, h = el.clientHeight;
      spots.forEach((s, i) => {
        const b = spotEls.current[i];
        if (!b) return;
        pv.copy(s.p).project(cam);
        const off = pv.z > 1 || Math.abs(pv.x) > 1.05 || Math.abs(pv.y) > 1.05;
        b.classList.toggle('off', off);
        if (!off) b.style.transform = `translate(${((pv.x + 1) / 2) * w}px,${((1 - pv.y) / 2) * h}px) translate(-50%,-50%)`;
      });
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [rm]);

  const focus = (i) => {
    api.current.focus?.(i);
    setActive(i);
    setCard(i >= 0 ? SPOTS[i] : null);
    setHint(false);
  };

  return (
    <section id="tour" className="band tour">
      <div className="wrap">
        <div className="tourhead">
          <div>
            <p className="kick rv">Panorama</p>
            <h2 className="rv d1">Look around the hall</h2>
          </div>
          <p className="lead rv d2">Drag to look around the hall. Tap the gold points to discover the stage, chandeliers, dining and more.</p>
        </div>
        <div className="stage3d rv" ref={stage} aria-label="Interactive 3D view of the Mervi hall">
          <div className="thint" style={{ opacity: hint ? 1 : 0 }}>← Drag to look around →</div>
          {SPOTS.map((s, i) => (
            <button key={s.k} className="hs off" ref={(b) => (spotEls.current[i] = b)} aria-label={s.t}
              onClick={(e) => { e.stopPropagation(); focus(i); }}>
              <span className="dot">{i + 1}</span>
              <span className="lb">{s.k}</span>
            </button>
          ))}
          <div className={`tcard${card ? ' show' : ''}`} role="dialog" aria-live="polite">
            <button onClick={() => focus(-1)} aria-label="Close">×</button>
            <h3>{card?.t}</h3>
            <p>{card?.d}</p>
          </div>
        </div>
        <div className="tnav">
          {SPOTS.map((s, i) => (
            <button key={s.k} className={active === i ? 'on' : ''} onClick={() => focus(i)}>{i + 1}. {s.k}</button>
          ))}
          <button className={active === -1 ? 'on' : ''} onClick={() => focus(-1)}>Full view</button>
          <a className="tnav3d" href="explore.html">Open the full 3D walkthrough →</a>
        </div>
      </div>
    </section>
  );
}
