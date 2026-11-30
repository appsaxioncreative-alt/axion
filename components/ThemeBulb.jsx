'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
const THEMES = [
  { id: 'forest', name: 'Forest', color: '#26734d' },
  { id: 'ocean', name: 'Ocean', color: '#1d6fd1' },
  { id: 'violet', name: 'Violet', color: '#6a4cf0' },
  { id: 'sunset', name: 'Sunset', color: '#e0701a' },
  { id: 'rose', name: 'Rose', color: '#d6336c' },
];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function ThemeBulb() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState('forest');
  const swingRef = useRef(null);
  const wrapRef = useRef(null);
  const startTilt = useRef(() => {});
  const kick = useRef(() => {});


    /* ---------- show only on the home page, at the top ---------- */
  const pathname = usePathname();
  const [atTop, setAtTop] = useState(true);
  const visible = pathname === '/' && atTop;

  useEffect(() => {
    const update = () => setAtTop(window.scrollY <= 10);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  useEffect(() => {
    if (!visible) setOpen(false);
  }, [visible]);

  /* ---------- theme: load + apply ---------- */
  useEffect(() => {
    try {
      const saved = localStorage.getItem('axion-theme');
      if (saved && THEMES.some((t) => t.id === saved)) setTheme(saved);
    } catch {}
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'forest') root.removeAttribute('data-theme');
    else root.dataset.theme = theme;
    try { localStorage.setItem('axion-theme', theme); } catch {}
  }, [theme]);

  /* ---------- swing physics + tilt ---------- */
  useEffect(() => {
    const el = swingRef.current;
    if (!el) return;
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let angle = 0, vel = 0, target = 0, raf;
    let tilting = false;
    let listening = false;

    const setVars = (x, y) => {
      root.style.setProperty('--tx', x.toFixed(3));
      root.style.setProperty('--ty', y.toFixed(3));
    };

    const onOrient = (e) => {
      if (e.gamma == null) return;
      const g = clamp(e.gamma, -45, 45);            // left / right
      const b = clamp((e.beta ?? 45) - 45, -45, 45); // forward / back
      tilting = true;
      target = -g * 0.9; // gravity keeps the bulb hanging straight
      setVars(g / 45, b / 45);
      root.style.setProperty('--mx', `${50 + (g / 45) * 40}%`);
      root.style.setProperty('--my', `${40 + (b / 45) * 30}%`);
    };

    const onMouse = (e) => {
      if (tilting) return;
      vel += clamp(e.movementX, -40, 40) * 0.03;
      setVars((e.clientX / window.innerWidth - 0.5) * 2, (e.clientY / window.innerHeight - 0.5) * 2);
    };

    startTilt.current = async () => {
      if (listening) return;
      const D = window.DeviceOrientationEvent;
      if (!D) return;
      if (typeof D.requestPermission === 'function') {
        try {
          if ((await D.requestPermission()) !== 'granted') return;
        } catch { return; }
      }
      window.addEventListener('deviceorientation', onOrient);
      listening = true;
    };
    kick.current = () => { vel += 7; };

    // Android and desktop need no permission; iOS asks on the first bulb tap
    if (!(window.DeviceOrientationEvent && typeof window.DeviceOrientationEvent.requestPermission === 'function')) {
      startTilt.current();
    }
    window.addEventListener('mousemove', onMouse, { passive: true });

    const t0 = performance.now();
    const loop = (now) => {
      const idle = reduce || tilting ? 0 : Math.sin((now - t0) / 1400) * 2.2;
      vel += (target + idle - angle) * 0.06;
      vel *= 0.94;
      angle += vel;
      el.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('deviceorientation', onOrient);
    };
  }, []);

  /* ---------- close panel on outside click / Escape ---------- */
  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const onBulb = () => {
    startTilt.current();
    kick.current();
    setOpen((o) => !o);
  };

  return (
    <div
      className="bulb-wrap"
      ref={wrapRef}
      style={{
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        transition: 'opacity .25s, visibility .25s',
      }}
    >      <div className="bulb-glow" aria-hidden="true" />
            <span className="bulb-pin" aria-hidden="true" />   {/* NEW */}

      <div className="bulb-swing" ref={swingRef}>
        <span className="bulb-cord" aria-hidden="true" />
        <button
          type="button"
          className="bulb-btn"
          onClick={onBulb}
          aria-label="Change site colours"
          aria-expanded={open}
        >
          <svg viewBox="0 0 40 58" aria-hidden="true">
            <rect x="12" y="41" width="16" height="5" rx="1.5" className="bulb-base" />
            <rect x="14" y="47" width="12" height="5" rx="1.5" className="bulb-base" />
            <path d="M17 52h6v3a3 3 0 0 1-6 0z" className="bulb-base" />
            <path
              d="M20 2C9 2 3 10 3 19c0 7 4 11 7 16v6h20v-6c3-5 7-9 7-16C37 10 31 2 20 2z"
              className="bulb-glass"
            />
            <path d="M15 40V25q5-8 10 0v15" className="bulb-fil" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="bulb-panel" role="dialog" aria-label="Colour theme">
          <p className="bulb-title">Pick a colour</p>
          <div className="bulb-swatches">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`bulb-sw ${theme === t.id ? 'on' : ''}`}
                style={{ '--sw': t.color }}
                onClick={() => setTheme(t.id)}
                aria-label={t.name}
                aria-pressed={theme === t.id}
                title={t.name}
              />
            ))}
          </div>
          <p className="bulb-hint">Tilt your phone and the bulb swings with it.</p>
        </div>
      )}
    </div>
  );
}