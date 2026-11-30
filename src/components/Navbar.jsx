import React, { useEffect, useState } from 'react';
import { vh } from '../hooks/viewport';
import { Link } from 'react-router-dom';
import { useTheme } from '../App';
import Logo from './Logo';

const LINKS = [
  ['How it works', '/#how-it-works'],
  ['Features', '/#features'],
  ['Runners', '/#for-runners'],
  ['FAQ', '/#faq'],
  ['About', '/#about'],
  ['Contact', '/#contact'],
];

const Sun = () => (<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>);
const Moon = () => (<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>);

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  /* highlight the link of the section currently in view */
  useEffect(() => {
    const ids = LINKS.map(([, h]) => h.split('#')[1]);
    const calc = () => {
      let cur = '';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < vh() * 0.4) cur = id;
      });
      setActive(cur);
    };
    calc();
    window.addEventListener('scroll', calc, { passive: true });
    return () => window.removeEventListener('scroll', calc);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav-in">
        <Link to="/" className="nav-logo" onClick={() => setOpen(false)} aria-label="Palgo home"><Logo light variant="Header" /></Link>

        <nav className="nav-links" aria-label="Main">
          {LINKS.map(([l, h]) => <Link key={l} to={h} className={active === h.split('#')[1] ? 'on' : ''}>{l}</Link>)}
        </nav>

        <div className="nav-right">
          <button className="icon-btn bare" onClick={toggleTheme} aria-label="Toggle theme">{theme === 'light' ? <Moon /> : <Sun />}</button>
          <Link to="/#waitlist" className="btn btn-green btn-sm nav-cta">Join waitlist</Link>
          <button className="icon-btn bare burger" onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}>
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className="nav-sheet" aria-hidden={!open}>
        {LINKS.map(([l, h], i) => (
          <Link key={l} to={h} className={active === h.split('#')[1] ? 'on' : ''} onClick={() => setOpen(false)} style={{ transitionDelay: `${open ? 60 + i * 45 : 0}ms` }}>{l}</Link>
        ))}
        <Link to="/#waitlist" className="btn btn-green" onClick={() => setOpen(false)} style={{ transitionDelay: `${open ? 60 + LINKS.length * 45 : 0}ms` }}>Join waitlist</Link>
      </div>
    </header>
  );
}
