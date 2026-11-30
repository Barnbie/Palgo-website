import React, { useRef, useEffect } from 'react';
import { vh } from '../hooks/viewport';
import Phone from '../components/Phone';
import { Fill, P } from '../components/Icons';
import { Reveal, SplitWords, useParallax } from '../hooks/motion';

const Apple = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>);
const Play = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#FFD400" d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594z"/>
    <path fill="#00B7FF" d="M1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924z"/>
    <path fill="#00E27A" d="M13.544 10.989l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973z"/>
    <path fill="#FF3D4A" d="M13.544 13.056l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/>
  </svg>
);

export default function Hero() {
  const stage = useRef(null);
  const chips = useRef([]);
  const orbs = useRef(null);

  /* parallax: chips drift at different speeds as you scroll */
  useParallax(stage, (p) => {
    chips.current.forEach((el, i) => {
      if (el) el.style.setProperty('--py', `${p * (i % 2 ? -46 : 38) * (1 + i * 0.25)}px`);
    });
    if (orbs.current) orbs.current.style.transform = `translate3d(0, ${p * -60}px, 0)`;
  });

  /* scroll tilt: leans right at the top, swings left as you scroll, and eases back on the way up.
     Starts the moment you scroll and glides toward its target every frame so it never jumps. */
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = stage.current && stage.current.querySelector('.phone-hero');
    if (!el) return;
    let cur = 0, raf = 0;
    const target = () => Math.max(0, Math.min(1, window.scrollY / (vh() * 0.55)));
    const paint = () => {
      el.style.setProperty('--rz', `${(9 - 18 * cur).toFixed(3)}deg`);
      el.style.setProperty('--ry', `${(-14 + 28 * cur).toFixed(3)}deg`);
    };
    const tick = () => {
      const t = target();
      cur += (t - cur) * 0.085;
      if (Math.abs(t - cur) < 0.0006) cur = t;
      paint();
      raf = cur === t ? 0 : requestAnimationFrame(tick);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    cur = target(); paint();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="hero">
      <div className="hero-orbs" ref={orbs} aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <SplitWords as="h1" className="hero-h1" text="Request help. Your price," breaks={[1, 3]} delay={120}>
            <span className="w"><span className="grad" style={{ transitionDelay: '560ms' }}>your terms.</span></span>
          </SplitWords>
          <Reveal delay={620}>
            <p className="lead">
              Need your car washed, your groceries bought or a tap fixed? Post the errand, name what you'll pay, and choose your runner. Done.
            </p>
          </Reveal>
          <Reveal delay={740} className="store-row">
            <a href="#waitlist" className="store apple"><i className="store-ic"><Apple /></i><span><small>Download on the</small><b>App Store</b></span></a>
            <a href="#waitlist" className="store play"><i className="store-ic"><Play /></i><span><small>Get it on</small><b>Google Play</b></span></a>
          </Reveal>
          <Reveal delay={860} className="trust">
            {['Secure payments', 'Live GPS tracking', 'You set the price'].map(t => (
              <span key={t}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>{t}</span>
            ))}
          </Reveal>
        </div>

        <Reveal variant="scale" delay={250} className="hero-stage">
          <div ref={stage} className="stage">
            <div className="stage-glow" />
            <Phone screen="home" className="phone-hero" />
            <div className="chip chip-a" ref={el => (chips.current[0] = el)}>
              <span className="chip-ic ok"><Fill d={P.verified} s={20} /></span>
              <span><b>Verified runner</b><small>ID and selfie check</small></span>
            </div>
            <div className="chip chip-b" ref={el => (chips.current[1] = el)}>
              <span className="chip-ic blue"><Fill d={P.coin} s={20} /></span>
              <span><b>Tunde offers ₦4,500</b><small>Counter · tap to accept</small></span>
            </div>
            <div className="chip chip-c" ref={el => (chips.current[2] = el)}>
              <span className="chip-ic ok"><Fill d={P.pin} s={20} /></span>
              <span><b>8 min away</b><small>Live on the map</small></span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
