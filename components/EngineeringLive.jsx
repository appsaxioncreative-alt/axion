'use client';

import { useEffect, useRef, useState } from 'react';

/* ---------------- Live deploy terminal ---------------- */
const steps = [
  ['Lint & type check', '1.2s'],
  ['148 tests passed', '4.8s'],
  ['Production build', '9.1s'],
  ['Security audit, 0 issues', '2.0s'],
  ['Deploy to edge network', '3.4s'],
];

export function PipelineTerminal() {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(steps.length + 1);
      return;
    }
    const id = setInterval(() => {
      setN((v) => (v >= steps.length + 3 ? 0 : v + 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const finished = n > steps.length;
  const progress = Math.min(n / (steps.length + 1), 1) * 100;

  return (
    <div className="eng-term" aria-label="Simulated deployment pipeline">
      <div className="eng-term-bar">
        <i /><i /><i />
        <span className="eng-term-title">deploy.sh</span>
        <span className="eng-live"><b /> LIVE</span>
      </div>
      <div className="eng-term-body">
        <p className="eng-cmd"><span>$</span> git push origin main</p>
        {steps.slice(0, Math.min(n, steps.length)).map(([label, time], i) => {
          const done = i < n - 1 || finished;
          return (
            <p key={label} className={`eng-line ${done ? 'ok' : 'run'}`}>
              <span className="eng-mark">{done ? '✓' : <em className="eng-spin" />}</span>
              <span className="eng-label">{label}</span>
              <span className="eng-time">{done ? time : '…'}</span>
            </p>
          );
        })}
        {finished && (
          <p className="eng-final">
            <span>→</span> Live in 12 regions · rollback ready
          </p>
        )}
        <span className="eng-caret" />
      </div>
      <div className="eng-progress"><i style={{ width: `${progress}%` }} /></div>
    </div>
  );
}

/* ---------------- Vitals dashboard ---------------- */
const scores = [
  ['Performance', 98],
  ['Accessibility', 100],
  ['Best practices', 100],
  ['SEO', 100],
];

function Ring({ label, value, ready }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!ready) return;
    const start = performance.now();
    const duration = 1500;
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, value]);

  return (
    <div className="eng-ring">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" pathLength="100" className="eng-ring-track" />
        <circle
          cx="50" cy="50" r="44" pathLength="100"
          className="eng-ring-fill"
          transform="rotate(-90 50 50)"
          style={{ strokeDashoffset: ready ? 100 - value : 100 }}
        />
      </svg>
      <strong>{count}</strong>
      <span>{label}</span>
    </div>
  );
}

const W = 300, H = 90, N = 40;
const seed = Array.from({ length: N }, (_, i) => 42 + Math.sin(i / 3) * 8);

export function Vitals() {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const [data, setData] = useState(seed);
  const [rps, setRps] = useState(1480);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setReady(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setData((d) => {
        const last = d[d.length - 1];
        const next = Math.min(62, Math.max(26, last + (Math.random() - 0.5) * 14));
        return [...d.slice(1), next];
      });
      setRps(1200 + Math.round(Math.random() * 600));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const min = 20, max = 70;
  const pts = data.map((v, i) => [
    (i / (N - 1)) * W,
    H - ((v - min) / (max - min)) * H,
  ]);
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const area = `${line} L${W} ${H} L0 ${H} Z`;
  const current = Math.round(data[data.length - 1]);

  return (
    <div className="eng-vitals" ref={ref}>
      <div className="eng-panel">
        <h3>Quality scores</h3>
        <p className="eng-sub">What we aim for on every launch</p>
        <div className="eng-rings">
          {scores.map(([l, v]) => <Ring key={l} label={l} value={v} ready={ready} />)}
        </div>
      </div>

      <div className="eng-panel">
        <div className="eng-panel-head">
          <div>
            <h3>Response time</h3>
            <p className="eng-sub">Live feed (simulated)</p>
          </div>
          <span className="eng-live dark"><b /> LIVE</span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="eng-chart" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="engArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#26734d" stopOpacity=".35" />
              <stop offset="100%" stopColor="#26734d" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#engArea)" />
          <path d={line} className="eng-chart-line" />
        </svg>
        <div className="eng-metrics">
          <div><strong>{current}<small>ms</small></strong><span>Latency</span></div>
          <div><strong>{rps.toLocaleString()}</strong><span>Requests / sec</span></div>
          <div><strong>99.98<small>%</small></strong><span>Uptime</span></div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Practice cards with cursor spotlight ---------------- */
export function PracticeCards({ items }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
  };
  return (
    <div className="cards five eng-practices">
      {items.map(([t, d], i) => (
        <article className="card eng-card" key={t} onMouseMove={onMove}>
          <span className="eng-num">{String(i + 1).padStart(2, '0')}</span>
          <h3>{t}</h3>
          <p>{d}</p>
        </article>
      ))}
    </div>
  );
}

/* ---------------- Tech marquee ---------------- */
export function TechMarquee({ items }) {
  const row = (rev) => (
    <div className={`eng-marquee-row ${rev ? 'rev' : ''}`}>
      <div className="eng-marquee-track">
        {[...items, ...items].map((t, i) => <span key={`${t}-${i}`}>{t}</span>)}
      </div>
    </div>
  );
  return (
    <div className="eng-marquee">
      {row(false)}
      {row(true)}
    </div>
  );
}