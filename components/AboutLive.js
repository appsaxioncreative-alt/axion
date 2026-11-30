'use client';

import { useEffect, useRef, useState } from 'react';

const pad = (n) => String(n + 1).padStart(2, '0');

/* Fades content in on scroll. Content stays visible if JavaScript does not run. */
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    el.classList.add('abt-wait');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.remove('abt-wait');
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="abt-reveal" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* Hero window: rotates through the "about" items */
export function StudioWindow({ items }) {
  const [active, setActive] = useState(0);
  const [title, text] = items[active];

  return (
    <div className="abt-win">
      <div className="abt-win-bar">
        <i /><i /><i />
        <span className="abt-win-title">axion / studio</span>
      </div>
      <div className="abt-win-tabs">
        {items.map(([t], i) => (
          <button
            type="button"
            key={t}
            className={i === active ? 'on' : ''}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="abt-win-body" key={active}>
        <span className="abt-win-num">{pad(active)}</span>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <div className="abt-progress">
        {/* The bar's animation drives the rotation; hovering pauses it */}
        <i key={active} onAnimationEnd={() => setActive((active + 1) % items.length)} />
      </div>
    </div>
  );
}

/* Cards with a spotlight that follows the cursor */
export function StoryCards({ items }) {
  const move = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--sx', `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty('--sy', `${e.clientY - box.top}px`);
  };

  return (
    <div className="abt-story">
      {items.map(([t, d], i) => (
        <Reveal key={t} delay={i * 100}>
          <article className="abt-card" onMouseMove={move}>
            <span className="abt-num">{pad(i)}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function WhySteps({ items }) {
  return (
    <ol className="abt-steps">
      {items.map(([t, d], i) => (
        <li key={t}>
          <Reveal delay={i * 120}>
            <span className="abt-dot">{i + 1}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function IndustryExplorer({ items }) {
  const [active, setActive] = useState(0);

  return (
    <div className="abt-explorer">
      <div className="abt-list">
        {items.map(([t], i) => (
          <button
            type="button"
            key={t}
            className={i === active ? 'on' : ''}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
          >
            <span>{t}</span>
            <b aria-hidden="true">→</b>
          </button>
        ))}
      </div>
      <div className="abt-detail">
        {items.map(([t, d], i) => (
          <article key={t} hidden={i !== active}>
            <span className="abt-detail-num">{pad(i)}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </div>
  );
}