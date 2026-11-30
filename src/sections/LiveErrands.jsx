import React, { useEffect, useState } from 'react';
import { Reveal, SplitWords, CountUp } from '../hooks/motion';

const POOL = [
  { id: 1, t: 'Grocery run', km: '1.2', ago: '2hrs ago', price: 5000 },
  { id: 2, t: 'Wash my car', km: '0.8', ago: '12 mins ago', price: 4000 },
  { id: 3, t: 'Fix my kitchen tap', km: '2.4', ago: '25 mins ago', price: 7500 },
  { id: 4, t: 'Pay my electricity bill', km: '1.9', ago: '40 mins ago', price: 2500 },
  { id: 5, t: 'Queue at the passport office', km: '3.1', ago: '1hr ago', price: 8000 },
  { id: 6, t: 'Collect my laundry', km: '1.5', ago: '1hr ago', price: 3500 },
  { id: 7, t: 'Carry a wardrobe upstairs', km: '0.6', ago: '3 mins ago', price: 6000 },
];

export default function LiveErrands() {
  const [list, setList] = useState(POOL.slice(0, 4));
  const [fresh, setFresh] = useState(null);

  /* a new errand "arrives" every few seconds */
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let n = 4;
    const t = setInterval(() => {
      const nxt = { ...POOL[n % POOL.length], id: 100 + n };
      n += 1;
      setFresh(nxt.id);
      setList(l => [nxt, ...l].slice(0, 4));
    }, 3600);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="sec alt" id="live">
      <div className="wrap live-grid">
        <div className="live-copy">
          <SplitWords text="Errands are being picked up right now" />
          <Reveal delay={150}>
            <p className="lead sm">Requests appear the second they’re posted. Runners nearby get a ping, compare the price, and respond, often within minutes.</p>
          </Reveal>
          <Reveal delay={250} className="stats">
            <div><b><CountUp to={3} suffix=" min" /></b><span>to a first offer*</span></div>
            <div><b><CountUp to={100} suffix="%" /></b><span>confirmed by both sides</span></div>
            <div><b>₦<CountUp to={0} /></b><span>hidden fees</span></div>
          </Reveal>
          <p className="fine">*Illustrative figures for the design preview.</p>
        </div>

        <Reveal variant="right" className="live-card">
          <div className="live-head"><span className="live-dot" />Errands near you<em>Live</em></div>
          <ul>
            {list.map((e) => (
              <li key={e.id} className={e.id === fresh ? 'fresh' : ''}>
                <div className="ec-top"><b>{e.t}</b><span>{e.km}km away</span></div>
                <div className="ec-mid"><strong>₦{e.price.toLocaleString('en-NG')}</strong><span>{e.ago}</span></div>
                <div className="ec-btn"><i className="g">Decline</i><i className="bl">Accept</i></div>
              </li>
            ))}
          </ul>
          <p className="fine c">Sample errands for the design preview.</p>
        </Reveal>
      </div>
    </section>
  );
}
