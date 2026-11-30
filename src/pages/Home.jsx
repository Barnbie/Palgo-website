import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Phone from '../components/Phone';
import { BicycleTop } from '../components/Vehicles';
import Hero from '../sections/Hero';
import Marquee from '../sections/Marquee';
import RunnerTurntable from '../sections/RunnerTurntable';
import RouteRide from '../sections/RouteRide';
import Features from '../sections/Features';
import LiveErrands from '../sections/LiveErrands';
import { Reveal, SplitWords } from '../hooks/motion';
import { Fill, P } from '../components/Icons';

const Ico = ({ children, s = 22 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

/* ── How it works ── */
function Steps({ items, tone }) {
  return (
    <div className="steps">
      {items.map(([t, p], i) => (
        <Reveal key={t} variant="up" delay={i * 140} className={`step ${i === items.length - 1 ? 'last' : ''}`}>
          <div className="step-rail"><span className={`num ${tone === 'g' && i < 2 ? 'g' : i === 2 ? (tone === 'g' ? 'b' : 'g') : 'b'}`}>{i + 1}</span>{i < items.length - 1 && <span className="rail-line" />}</div>
          <div><h3>{t}</h3><p>{p}</p></div>
        </Reveal>
      ))}
    </div>
  );
}

function HowItWorks() {
  return (
    <section className="sec" id="how-it-works">
      <div className="wrap">
        <div className="sec-head">
          <SplitWords text="How Palgo works" />
        </div>
        <div className="how-grid">
          <Reveal variant="left" className="how-col">
            <h3 className="col-title b">For you, the requester</h3>
            <Steps tone="b" items={[
              ['Post your errand', 'Tell us what you need done, add the details, and name the price you’re willing to pay.'],
              ['Pick your runner', 'Runners reply with their offer. Compare prices and profiles, then choose the one that works for you.'],
              ['Track & confirm', 'Watch your runner on the live map. Once done and both sides confirm, send payment to the runner’s account.'],
            ]} />
          </Reveal>
          <Reveal variant="right" delay={120} className="how-col">
            <h3 className="col-title g">For errand runners</h3>
            <Steps tone="g" items={[
              ['See live requests', 'Browse open errands near you in real time. See the client’s offered price before you decide to respond.'],
              ['Make your offer', 'Accept the client’s price or counter with your own. You’re always in control of what you earn.'],
              ['Complete & get paid', 'Finish the job, confirm completion, and receive payment straight to your Palgo wallet. Withdraw anytime.'],
            ]} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Runner banner ── */
function RunnerBanner() {
  return (
    <section className="sec" id="for-runners">
      <div className="wrap">
        <Reveal variant="scale">
          <div className="banner">
            <div className="blue-glow g3" aria-hidden="true" />
            <div className="banner-copy">
              <h2 className="h2 on-blue">Turn your free time into income</h2>
              <p>Set your own schedule, choose the jobs you want, negotiate your price. Palgo works around you, not the other way round.</p>
              <div className="hero-actions">
                <Link to="/#waitlist" className="btn btn-green">Join as a runner</Link>
                <Link to="/#waitlist" className="btn btn-outline-w">Request an errand</Link>
              </div>
            </div>
            <div className="banner-art">
              <Phone screen="done" className="phone-banner" />
              <div className="chip chip-pay"><span className="chip-ic ok"><Fill d={P.ok} s={20} /></span><span><b>+₦4,500 received</b><small>Groceries for Ada</small></span></div>
            </div>
            {/* looping road with a bike */}
            <svg className="banner-road" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
              <path id="loop-road" d="M0 52 C 200 20, 340 76, 560 46 S 940 14, 1200 50" stroke="rgba(255,255,255,.2)" strokeWidth="22" fill="none" />
              <path d="M0 52 C 200 20, 340 76, 560 46 S 940 14, 1200 50" stroke="rgba(255,255,255,.55)" strokeWidth="2" strokeDasharray="12 12" fill="none" />
              <g><animateMotion dur="9s" repeatCount="indefinite" rotate="auto"><mpath href="#loop-road" /></animateMotion><BicycleTop scale={1.6} /></g>
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── FAQ ── */
const FAQS = [
  ['What kind of errands can I request?', 'Almost anything: grocery shopping, home repairs, cleaning, deliveries, bill payments, pickups, and more. If you can describe it, you can post it on Palgo.'],
  ['How do I pay for an errand?', 'Once both parties confirm completion, you send payment directly to the runner’s verified account number, linked to their Palgo wallet.'],
  ['Can I negotiate the price?', 'Yes. You set your price when you post the errand. Runners can accept or send a counteroffer. You choose which offer works before anything is confirmed.'],
  ['How do I track my runner?', 'Palgo has a live map built right in. Once a runner accepts your errand, you can watch their location update in real time until the job is done.'],
  ['How do runners get paid?', 'Payment goes directly to your Palgo wallet after both parties confirm completion. Withdraw to your bank account any time from within the app.'],
  ['When will Palgo be available?', 'We’re currently in the early access phase. Join the waitlist and you’ll be among the first to know when Palgo launches in your area.'],
];
function Faq({ q, a, i }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={i * 70} className={`faq ${open ? 'open' : ''}`}>
      <button onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span>{q}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      </button>
      <div className="faq-a"><div><p>{a}</p></div></div>
    </Reveal>
  );
}

/* ── Page ── */
export default function Home() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);

  const join = () => {
    if (!name.trim() || !email.trim()) { setErr('Please enter your name and email.'); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { setErr('Please enter a valid email.'); return; }
    setErr(''); setDone(true); setName(''); setEmail('');
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <RunnerTurntable />
        <HowItWorks />
        <RouteRide />
        <Features />
        <LiveErrands />
        <RunnerBanner />

        <section className="sec alt" id="faq">
          <div className="wrap">
            <div className="sec-head">
              <SplitWords text="Frequently asked questions" />
            </div>
            <div className="faq-grid">{FAQS.map(([q, a], i) => <Faq key={q} q={q} a={a} i={i} />)}</div>
          </div>
        </section>

        <section className="sec" id="waitlist">
          <div className="wrap narrow center">
            <SplitWords text="Be first when Palgo launches" />
            <Reveal delay={150}><p className="lead sm c">Drop your email and we’ll reach out with early access the moment Palgo goes live in your area.</p></Reveal>
            <Reveal variant="scale" delay={200} className="form-card">
              <input type="text" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
              <input type="email" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} />
              <div className="form-btns">
                <button className="btn btn-blue" onClick={join}>I need errands done</button>
                <button className="btn btn-green" onClick={join}>I want to run errands</button>
              </div>
              {err && <div className="form-err" role="alert">{err}</div>}
              {done && <div className="form-ok" role="status"><Ico s={20}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></Ico>You’re on the list! We’ll be in touch soon.</div>}
            </Reveal>
            <p className="fine c">No spam. No pressure. Unsubscribe anytime.</p>
          </div>
        </section>

        <section className="sec alt" id="about">
          <div className="wrap">
            <div className="sec-head">
              <SplitWords text="Built on a simple idea" />
              <Reveal delay={150}><p className="lead sm c">Everyone needs help sometimes. And a lot of people have time and hustle to offer. Palgo brings both sides together: simply, fairly, and on your terms.</p></Reveal>
            </div>
            <div className="cards3">
              {[
                ['b', P.users, 'Community first', 'Palgo connects real people in the same community. No corporate middlemen, just humans helping humans.'],
                ['g', P.coin, 'Fair earnings', 'Runners set their own rates and negotiate every job. No hidden deductions. You keep what you earn.'],
                ['b', P.verified, 'Built for trust', 'Every transaction requires dual confirmation. Payment only moves when both sides are satisfied.'],
              ].map(([t, ic, h, p], i) => (
                <Reveal key={h} delay={i * 110} className="card hov">
                  <span className={`ic ${t}`}><Fill d={ic} s={24} /></span>
                  <h3>{h}</h3><p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="contact">
          <div className="wrap">
            <div className="sec-head">
              <SplitWords text="We’d love to hear from you" />
              <Reveal delay={150}><p className="lead sm c">Have a question, partnership idea, or just want to say hi?</p></Reveal>
            </div>
            <div className="cards3 contact">
              {[
                ['b', P.mail, 'Email us', 'hello@palgo.app'],
                ['g', P.chat, 'Support', 'support@palgo.app'],
                ['b', P.pin, 'Location', 'Lagos, Nigeria'],
              ].map(([t, ic, h, s], i) => (
                <Reveal key={h} delay={i * 90} className="card row hov">
                  <span className={`ic ${t}`}><Fill d={ic} s={22} /></span>
                  <div><h3>{h}</h3><p>{s}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
