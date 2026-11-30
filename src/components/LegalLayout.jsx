import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { Reveal } from '../hooks/motion';

export default function LegalLayout({ title, updated, children }) {
  return (
    <>
      <Navbar />
      <section className="legal-hero">
        <div className="legal-hero-in">
          <Reveal variant="left">
            <Link to="/" className="legal-back">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
              Back to home
            </Link>
          </Reveal>
          <Reveal delay={80}><h1>{title}</h1></Reveal>
          <Reveal delay={160}><p>Last updated: {updated}</p></Reveal>
        </div>
      </section>
      <Reveal className="legal-body">{children}</Reveal>
      <Footer />
    </>
  );
}
