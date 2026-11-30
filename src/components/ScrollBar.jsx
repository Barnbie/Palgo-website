import React, { useEffect, useRef } from 'react';
import { vh } from '../hooks/viewport';

/* Thin green progress bar fixed to the top of the page */
export default function ScrollBar() {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - vh();
      const p = h > 0 ? window.scrollY / h : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return <div className="scrollbar" aria-hidden="true"><div ref={bar} className="scrollbar-fill" /></div>;
}
