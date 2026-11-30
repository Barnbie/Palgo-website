import React, { useEffect, useRef, useState } from 'react';
import Phone, { Screen } from '../components/Phone';
import { Fill, P } from '../components/Icons';
import { Reveal, SplitWords, reducedMotion } from '../hooks/motion';

const I = { pin: P.pin, chat: P.chat, card: P.wallet, check: P.verified, bell: P.bell, lock: P.lock };

/* `screen` = which phone screen is shown while this feature is in focus */
const FEATURES = [
  { icon: I.pin,   screen: 'map',    title: 'Live GPS tracking', text: 'Watch your runner move in real time on the map. No more wondering. You always know exactly where your errand is.' },
  { icon: I.chat,  screen: 'offers', title: 'Price negotiation', text: 'You name a price, runners can accept or counter. No fixed rates, just a fair deal both sides agree on.' },
  { icon: I.card,  screen: 'wallet', title: 'Runner wallet', text: 'Earnings land in your Palgo wallet the moment a job is confirmed. Withdraw to your bank account whenever you want.' },
  { icon: I.check, screen: 'done',   title: 'Dual confirmation', text: 'Both the requester and runner confirm when the job is done. Payment only moves when both sides agree.' },
  { icon: I.bell,  screen: 'post',   title: 'Instant notifications', text: 'Runners get alerted the moment a request is posted. Requesters hear back fast, with no long waiting.' },
  { icon: I.lock,  screen: 'pay',    title: 'Secure payments', text: 'Payments go through verified account numbers tied to runner wallets. No cash risk, no loss.' },
];

export default function Features() {
  const [active, setActive] = useState(0);
  const items = useRef([]);

  /* the feature nearest the middle of the screen owns the phone */
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((es) => {
      es.forEach(e => { if (e.isIntersecting) setActive(Number(e.target.dataset.i)); });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    items.current.forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const screens = ['map', 'offers', 'wallet', 'done', 'post', 'pay'];
  const cur = FEATURES[active].screen;

  return (
    <section className="sec" id="features">
      <div className="wrap">
        <div className="sec-head">
          <SplitWords text="Built to make errands effortless" />
        </div>

        <div className="feat-grid">
          <div className="feat-list">
            {FEATURES.map((f, i) => (
              <div key={f.title} data-i={i} ref={el => (items.current[i] = el)} className={`feat ${active === i ? 'on' : ''}`}>
                <Reveal variant="left" delay={60}>
                  <div className="feat-in">
                    <span className={`ic ${i % 2 ? 'g' : 'b'}`}>
                      <Fill d={f.icon} s={24} />
                    </span>
                    <div><h3>{f.title}</h3><p>{f.text}</p></div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>

          <div className="feat-phone">
            <div className="feat-sticky">
              <div className="feat-halo" />
              <Phone className="phone-feat">
                {screens.map(s => (
                  <div key={s} className={`xfade ${s === cur ? 'on' : ''}`}><Screen name={s} /></div>
                ))}
              </Phone>
              <div className="feat-dots">{screens.map(s => <i key={s} className={s === cur ? 'on' : ''} />)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
