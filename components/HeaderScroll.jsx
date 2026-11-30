'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Header is transparent at the top of the page, and gets a solid background as soon as you scroll.
export default function HeaderScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const header = document.querySelector('.nav-wrap');
    if (!header) return;
    const update = () => header.classList.toggle('scrolled', window.scrollY > 10);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  return null;
}