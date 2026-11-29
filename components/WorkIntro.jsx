'use client';

import { useEffect, useRef, useState } from 'react';

export default function WorkIntro({ count = 0 }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setShow(true); io.disconnect(); }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!show || !count) return;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / 1200, 1);
      setN(Math.round(count * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [show, count]);

  return (
    <div className={`work-intro ${show ? 'in' : ''}`} ref={ref}>
      <span className="work-live">
        <b /> {n || count} live {count === 1 ? 'project' : 'projects'}
      </span>
      <h2>
        Our work, <em>live and running</em>
      </h2>
      <p>Real, working products you can open and try. No mockups, no screenshots of ideas.</p>
    </div>
  );
}