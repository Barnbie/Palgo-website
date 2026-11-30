import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { Reveal } from '../hooks/motion';

const COLS = [
  ['Product', [['How it works', '/#how-it-works'], ['Features', '/#features'], ['FAQ', '/#faq'], ['Become a Runner', '/#for-runners']]],
  ['Company', [['About us', '/#about'], ['Contact', '/#contact']]],
  ['Legal', [['Privacy policy', '/privacy-policy'], ['Terms of service', '/terms-of-service'], ['Cookie policy', '/cookie-policy']]],
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-road" aria-hidden="true">
        <svg viewBox="0 0 1200 96" preserveAspectRatio="none">
          <line x1="0" y1="82" x2="1200" y2="82" stroke="rgba(255,255,255,.22)" strokeWidth="2" strokeDasharray="14 12" />
        </svg>
        <div className="walker">
          <svg viewBox="0 0 40 64" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g className="w-leg b"><line x1="20" y1="37" x2="20" y2="61" stroke="#9FB4E8" strokeWidth="5" /></g>
            <g className="w-arm free"><line x1="20" y1="21" x2="20" y2="38" stroke="#9FB4E8" strokeWidth="4.5" /></g>
            <g className="w-body">
              <line x1="20" y1="17" x2="20" y2="38" stroke="#fff" strokeWidth="8" />
              <circle cx="20" cy="9" r="6" fill="#fff" />
              <path d="M14 7.5c1-4.5 11-4.5 12 0z" fill="#10B981" />
            </g>
            <g className="w-leg a"><line x1="20" y1="37" x2="20" y2="61" stroke="#fff" strokeWidth="5" /></g>
            <g className="w-arm"><line x1="20" y1="21" x2="28" y2="35" stroke="#fff" strokeWidth="4.5" /></g>
            <g className="w-bag">
              <path d="M24.5 36.5c0-6 7-6 7 0" stroke="#fff" strokeWidth="1.6" />
              <rect x="21" y="36" width="14" height="15" rx="3" fill="#10B981" />
              <rect x="21" y="36" width="14" height="4" rx="2" fill="#34D399" />
            </g>
          </svg>
        </div>
      </div>
      <Reveal className="footer-in">
        <div className="footer-brand">
          <Link to="/"><Logo light variant="Footer" /></Link>
          <p>Your personal errand network. Request help on your terms, any time, anywhere.</p>
        </div>
        {COLS.map(([t, items]) => (
          <div key={t}>
            <h4>{t}</h4>
            {items.map(([l, h]) => <Link key={l} to={h}>{l}</Link>)}
          </div>
        ))}
      </Reveal>
      <div className="footer-bar">
        <p>© {year} Palgo. All rights reserved.</p>
        <p>Developed by <b>Lumie Web Studios</b></p>
      </div>
    </footer>
  );
}
