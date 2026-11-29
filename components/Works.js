'use client';
import { useMemo, useRef, useState } from 'react';
import SitePreview from './SitePreview';
export function vid() {
  try {
    let v = localStorage.getItem('axion_vid');
    if (!v) { v = Math.random().toString(36).slice(2, 12); localStorage.setItem('axion_vid', v); }
    return v;
  } catch { return ''; }
}

export function track(payload) {
  const body = JSON.stringify({ vid: vid(), ref: document.referrer, ...payload });
  if (navigator.sendBeacon) navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }));
  else fetch('/api/track', { method: 'POST', body, keepalive: true });
}

// Stored URLs may lack "https://", which makes the browser treat them as paths on this site
function fullUrl(url = '') {
  const u = String(url).trim();
  if (!u) return '#';
  return /^https?:\/\//i.test(u) ? u : `https://${u.replace(/^\/+/, '')}`;
}
function host(url) {
  try { return new URL(fullUrl(url)).hostname.replace(/^www\./, ''); } catch { return ''; }
}

const hues = { fitness: 150, fashion: 330, ecommerce: 28, 'e-commerce': 28, education: 215, healthcare: 190 };
function hueFor(cat = '') {
  const k = cat.toLowerCase();
  const hit = Object.keys(hues).find((h) => k.includes(h));
  if (hit) return hues[hit];
  let n = 0; for (const c of k) n = (n * 31 + c.charCodeAt(0)) % 360;
  return n;
}

export default function Works({ projects }) {
  const [filter, setFilter] = useState('All');
  const track_ = useRef(null);
  const [active, setActive] = useState(0);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const onScroll = (e) => {
    const el = e.currentTarget, mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0, dist = Infinity;
    [...el.children].forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < dist) { dist = d; best = i; } });
    setActive(best);
  };
  const down = (e) => { if (e.pointerType !== 'mouse') return; drag.current = { down: true, x: e.clientX, left: e.currentTarget.scrollLeft, moved: false }; e.currentTarget.classList.add('dragging'); };
  const move = (e) => { const d = drag.current; if (!d.down) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 5) d.moved = true; e.currentTarget.scrollLeft = d.left - dx; };
  const up = (e) => { drag.current.down = false; e.currentTarget.classList.remove('dragging'); };
  const stopClick = (e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } };
  const cats = useMemo(() => ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))], [projects]);

  if (!projects.length)
    return <p className="muted">New demos are on the way. Check back soon.</p>;

  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  const slide = (dir) => {
    const el = track_.current; if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 300), behavior: 'smooth' });
  };
  const pick = (c) => { setFilter(c); track_.current?.scrollTo({ left: 0 }); };

  return (
    <>
      {cats.length > 2 && (
        <div className="chips works-filter">
          {cats.map((c) => (
            <button type="button" key={c} aria-pressed={filter === c}
              className={filter === c ? 'chip on' : 'chip'} onClick={() => pick(c)}>{c}</button>
          ))}
        </div>
      )}

      <div className="wcarousel">
        <button type="button" className="wnav prev" aria-label="Previous projects" onClick={() => slide(-1)}>‹</button>

        <div className="wtrack" ref={track_} tabIndex={0} aria-label="Project demos" onScroll={onScroll} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onClickCapture={stopClick}>
          {shown.map((p, i) => {
            const h = hueFor(p.category);
            return (
              <a
                key={p.id}
                className={`wcard${i === active ? ' active' : ''}`}
                href={fullUrl(p.url)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title}, opens live demo in a new tab`}
                onClick={() => track({ type: 'click', projectId: p.id, label: p.title })}
              >
                <div className="wprev" style={{ '--h': h }}>
                  <div className="wbar">
                    <i /><i /><i />
                    <span className="whost">{host(p.url)}</span>
                  </div>
                  <div className="wscreen">
                    {p.image
                      ? <img src={p.image} alt={`Preview of ${p.title}`} loading="lazy" />
                      : <span className="winitial" aria-hidden="true">{(p.title || '?').charAt(0)}</span>}
                  </div>
                  <span className="wlive"><b /> Live demo</span>
                </div>

                <div className="wbody">
                  <div className="wcard-cat">{p.category || 'Demo'}</div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="tags">{(p.tags || []).map((t) => <span key={t}>{t}</span>)}</div>
                  <span className="wcard-link">Open live demo ↗</span>
                  <span className="wsource"><img src="/logo.png" alt="" /> Designed and built by Axion Creatives</span>
                </div>
              </a>
            );
          })}
        </div>

        <button type="button" className="wnav next" aria-label="Next projects" onClick={() => slide(1)}>›</button>
      </div>
    </>
  );
}