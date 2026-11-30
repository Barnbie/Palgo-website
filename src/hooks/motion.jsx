import React, { useEffect, useRef, useState } from 'react';
import { vh, ready } from './viewport';

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Fires once when the element enters the viewport */
export function useInView(options = { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion() || typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    let io, dead = false;
    ready.then(() => {
      if (dead) return;
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { setInView(true); io.disconnect(); }
      }, options);
      io.observe(el);
    });
    return () => { dead = true; if (io) io.disconnect(); };
  }, []); // eslint-disable-line
  return [ref, inView];
}

/* Scroll-reveal wrapper. variant: up | down | left | right | scale | blur */
export function Reveal({ children, variant = 'up', delay = 0, as: Tag = 'div', className = '', style, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`rv rv-${variant} ${inView ? 'in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* Headline that reveals word by word */
export function SplitWords({ text, className = '', delay = 0, step = 55, as: Tag = 'h2', breaks = [], children }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const words = text.split(' ');
  return (
    <Tag ref={ref} className={`split ${inView ? 'in' : ''} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ transitionDelay: `${delay + i * step}ms` }}>{w}</span>
          </span>
          {' '}
          {breaks.includes(i) && <span className="brk" aria-hidden="true" />}
        </React.Fragment>
      ))}
      {children}
    </Tag>
  );
}

/* Number that counts up when visible */
export function CountUp({ to, prefix = '', suffix = '', duration = 1200, format = true }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [n, setN] = useState(reducedMotion() ? to : 0);
  useEffect(() => {
    if (!inView || reducedMotion()) { if (inView) setN(to); return; }
    let raf; const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      setN(Math.round(to * eased));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{prefix}{format ? n.toLocaleString('en-NG') : n}{suffix}</span>;
}

/* 0 → 1 progress through a tall (sticky) section. Calls cb on every frame. */
export function useScrollProgress(ref, cb) {
  const cbRef = useRef(cb);
  cbRef.current = cb;
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - vh();
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      cbRef.current(p);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [ref]);
}

/* How far an element has travelled through the viewport (for parallax): -1 … 1 */
export function useParallax(ref, cb) {
  const cbRef = useRef(cb); cbRef.current = cb;
  useEffect(() => {
    if (reducedMotion()) return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height / 2 - vh() / 2;
      cbRef.current(Math.max(-1.5, Math.min(1.5, mid / vh())));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [ref]);
}
