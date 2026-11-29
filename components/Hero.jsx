'use client';
import { useEffect, useRef } from 'react';

const HEADLINE = 'We turn ideas into products people actually use.'.split(' ');

export default function Hero() {
  const root = useRef(null);
  const cv = useRef(null);

  useEffect(() => {
    const el = root.current, canvas = cv.current, ctx = canvas.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

    // One object: a glowing icosahedron
    const t = (1 + Math.sqrt(5)) / 2;
    const V = [[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]]
      .map((v) => { const l = Math.hypot(...v); return v.map((x) => x / l); });
    const E = [];
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++)
      if (Math.hypot(V[i][0]-V[j][0], V[i][1]-V[j][1], V[i][2]-V[j][2]) < 1.1) E.push([i, j]);

    let w = 0, h = 0, rx = 0, ry = 0, tx = 0, ty = 0, raf = 0;
    const size = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height; canvas.width = w * d; canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const ro = new ResizeObserver(() => { size(); if (reduce) frame(0); });
    ro.observe(canvas); size();

    const move = (e) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientY - r.top) / r.height - 0.5) * 0.9;
      ty = ((e.clientX - r.left) / r.width - 0.5) * 1.4;
      el.style.setProperty('--mx', e.clientX - r.left + 'px');
      el.style.setProperty('--my', e.clientY - r.top + 'px');
    };
    if (fine) el.addEventListener('pointermove', move);

    function frame(ms) {
      const time = ms / 1000;
      rx += (tx - rx) * 0.05; ry += (ty - ry) * 0.05;
      const a = time * 0.25 + ry, b = 0.45 + rx;
      const R = Math.min(w, h) * 0.38, cx = w / 2, cy = h / 2;
      ctx.clearRect(0, 0, w, h);
      const P = V.map(([x, y, z]) => {
        const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a);
        const y2 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b);
        const s = 1 / (1 - z2 * 0.3);
        return { x: cx + x1 * R * s, y: cy + y2 * R * s, d: (z2 + 1) / 2 };
      });
      ctx.lineWidth = 1.2;
      for (const [i, j] of E) {
        const d = (P[i].d + P[j].d) / 2;
        ctx.strokeStyle = `rgba(63,220,143,${0.12 + d * 0.55})`;
        ctx.beginPath(); ctx.moveTo(P[i].x, P[i].y); ctx.lineTo(P[j].x, P[j].y); ctx.stroke();
      }
      ctx.shadowColor = '#3fdc8f'; ctx.shadowBlur = 14;
      for (const p of P) {
        ctx.fillStyle = `rgba(200,255,228,${0.35 + p.d * 0.65})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2 + p.d * 2.6, 0, 6.283); ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (!reduce) raf = requestAnimationFrame(frame);
    }
    if (reduce) frame(0); else raf = requestAnimationFrame(frame);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); el.removeEventListener('pointermove', move); };
  }, []);

  return (
    <section className="cine" ref={root}>
      <div className="cine-inner">
        <div>
          <p className="cine-kicker cine-fade" style={{ '--d': '.1s' }}>Ideas. Code. Real impact.</p>
          <h1 className="cine-h1" aria-label={HEADLINE.join(' ')}>
            {HEADLINE.map((word, i) => (
              <span key={i}>
                <span className="hw" aria-hidden="true"><span style={{ '--d': `${0.25 + i * 0.09}s` }}>{word}</span></span>{' '}
              </span>
            ))}
          </h1>
          <p className="cine-lead cine-fade" style={{ '--d': '1s' }}>
            Mobile apps, web platforms and custom software. From idea to launch, and we stay with you after.
          </p>
          <div className="cine-actions cine-fade" style={{ '--d': '1.2s' }}>
            <a className="btn-cine" href="#works">Explore our work <span aria-hidden="true">↓</span></a>
            <a className="btn-cine ghost" href="/start">Start a project</a>
          </div>
        </div>

        <div className="cine-visual" aria-hidden="true">
          <canvas ref={cv} />
          <span className="cine-ring" />
          <img className="cine-logo" src="/logo.png" alt="" />
        </div>
      </div>
    </section>
  );
}