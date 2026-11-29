'use client';
import { useEffect } from 'react';

// Header is transparent over the hero, and gets a solid background once you scroll past it.
export default function HeaderScroll() {
  useEffect(() => {
    const header = document.querySelector('.nav-wrap');
    const hero = document.querySelector('.cine');
    if (!header || !hero) return;
    const update = () => {
      const limit = hero.offsetHeight - header.offsetHeight - 8;
      header.classList.toggle('scrolled', window.scrollY >= limit);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return null;
}