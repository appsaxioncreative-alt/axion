'use client';
import { useEffect } from 'react';

// Sections fade and rise as they scroll into view. Content above the fold is never hidden.
export default function ScrollReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('main .section').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('reveal'); io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}