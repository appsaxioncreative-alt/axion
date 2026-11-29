'use client';

import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 5, max: 10, suffix: '+', label: 'Apps launched' },
  { value: 40, max: 50, suffix: '+', label: 'Happy clients' },
  { value: 2, max: 10, suffix: '+', label: 'Years of experience' },
  { value: 100, max: 100, suffix: '%', label: 'Client focused' },
];

function Gauge({ value, max, suffix, label }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const [count, setCount] = useState(0);

  // start when the card scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // count-up
  useEffect(() => {
    if (!ready) return;
    const duration = 1400;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, value]);

  const pct = (value / max) * 100;
  const angle = ready ? -90 + (pct / 100) * 180 : -90;

  const ticks = Array.from({ length: 11 }, (_, i) => {
    const a = (Math.PI * (180 + i * 18)) / 180;
    const r1 = 54;
    const r2 = i % 5 === 0 ? 47 : 50;
    return {
      x1: 60 + r1 * Math.cos(a),
      y1: 60 + r1 * Math.sin(a),
      x2: 60 + r2 * Math.cos(a),
      y2: 60 + r2 * Math.sin(a),
    };
  });

  return (
    <div className="gauge-card" ref={ref}>
      <svg viewBox="0 0 120 70" className="gauge-svg" aria-hidden="true">
        <path d="M 12 60 A 48 48 0 0 1 108 60" pathLength="100" className="gauge-track" />
        <path
          d="M 12 60 A 48 48 0 0 1 108 60"
          pathLength="100"
          className="gauge-fill"
          style={{ strokeDashoffset: ready ? 100 - pct : 100 }}
        />
        {ticks.map((t, i) => (
          <line key={i} {...t} className="gauge-tick" />
        ))}
        <g className="gauge-needle" style={{ transform: `rotate(${angle}deg)` }}>
          <line x1="60" y1="60" x2="60" y2="20" />
        </g>
        <circle cx="60" cy="60" r="4.5" className="gauge-hub" />
      </svg>

      <strong className="gauge-value">
        {count}
        {suffix}
      </strong>
      <span className="gauge-label">{label}</span>
    </div>
  );
}

export default function StatsGauges() {
  return (
    <section className="container stats">
      {stats.map((s) => (
        <Gauge key={s.label} {...s} />
      ))}
    </section>
  );
}