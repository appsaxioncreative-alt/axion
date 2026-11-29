'use client';

import { useEffect, useRef, useState } from 'react';

const icons = [
  // shield
  <path key="a" d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z M9 12l2.2 2.2L15.5 10" />,
  // bolt
  <path key="b" d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />,
  // chat
  <path key="c" d="M4 5h16v11H9l-5 4V5z M8 10h8 M8 13h5" />,
  // rocket
  <path key="d" d="M12 2c3 2 5 5 5 9l-2 4H9l-2-4c0-4 2-7 5-9z M9 15l-2 4 3-1 M15 15l2 4-3-1 M12 9.5v.01" />,
];

export default function WhyUs({ items }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setShow(true); io.disconnect(); }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
  };

  return (
    <div className={`why-grid ${show ? 'in' : ''}`} ref={ref}>
      {items.map(([t, d], i) => (
        <article
          className="why-card"
          key={t}
          style={{ '--i': i }}
          onMouseMove={onMove}
        >
          <span className="why-bignum" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="why-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">{icons[i % icons.length]}</svg>
          </div>
          <h3>{t}</h3>
          <p>{d}</p>
          <span className="why-line" aria-hidden="true" />
        </article>
      ))}
    </div>
  );
}