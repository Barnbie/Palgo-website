import React, { useEffect, useRef, useState } from 'react';
import { Avatar } from '../components/Icons';
import { BicycleTop } from '../components/Vehicles';
import { Reveal, useScrollProgress, reducedMotion } from '../hooks/motion';

/* A winding road, bottom → top */
const ROAD = 'M 60 590 C 60 510 300 530 300 450 C 300 370 60 390 60 310 C 60 230 300 250 300 170 C 300 110 210 80 180 36';

const STEPS = [
  { at: 0,    time: '09:10', title: 'The supermarket', text: 'Tunde shops Ada’s list. Price agreed at ₦4,500.', who: 'T', place: 'Shopping' },
  { at: 0.5,  time: '09:26', title: 'On the way', text: 'Ada follows every turn on the live map.', who: 'T', place: 'On the road' },
  { at: 1,    time: '09:40', title: 'Ada’s door', text: 'All done. Both confirm and payment is released to Tunde’s wallet.', who: 'A', place: 'Done' },
];

export default function RouteRide() {
  const sec = useRef(null);
  const road = useRef(null);
  const trail = useRef(null);   // <g> holding the glowing + crisp trail lines
  const bike = useRef(null);
  const [step, setStep] = useState(0);
  const [pts, setPts] = useState([]);
  const [len, setLen] = useState(0);
  const lenRef = useRef(0);
  const stepRef = useRef(0);

  /* measure the road once */
  useEffect(() => {
    const p = road.current; if (!p) return;
    const L = p.getTotalLength();
    lenRef.current = L; setLen(L);
    setPts(STEPS.map(s => { const q = p.getPointAtLength(L * s.at); return { x: q.x, y: q.y }; }));
    place(0);
  }, []); // eslint-disable-line

  const place = (prog) => {
    const p = road.current, L = lenRef.current; if (!p || !L) return;
    const d = L * prog;
    const a = p.getPointAtLength(Math.max(0, d - 2));
    const b = p.getPointAtLength(Math.min(L, d + 2));
    const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    const c = p.getPointAtLength(d);
    if (bike.current) bike.current.setAttribute('transform', `translate(${c.x} ${c.y}) rotate(${ang})`);
    if (trail.current) trail.current.querySelectorAll('path').forEach(t => {
      t.style.strokeDasharray = L; t.style.strokeDashoffset = L * (1 - prog);
    });
  };

  useScrollProgress(sec, (raw) => {
    const prog = reducedMotion() ? 1 : Math.min(1, Math.max(0, (raw - 0.06) / 0.86));
    place(prog);
    const s = prog >= 0.97 ? 2 : prog >= 0.48 ? 1 : 0;
    if (s !== stepRef.current) { stepRef.current = s; setStep(s); }
  });

  const cur = STEPS[step];

  return (
    <section className="blue-sec ride" id="ride" ref={sec}>
      <div className="ride-sticky">
        <div className="blue-glow g2" aria-hidden="true" />
        <div className="wrap ride-grid">
          <div className="ride-copy">
            <h2 className="h2 on-blue">One errand. Three steps. Done by 9:40.</h2>

            <div className="step-card" key={step}>
              <Avatar tone={cur.who === 'A' ? 'g' : 'b'} />
              <div>
                <b>{cur.title} · {cur.time}</b>
                <p>{cur.text}</p>
              </div>
            </div>

            <div className="step-dots" aria-label={`Step ${step + 1} of 3`}>
              {STEPS.map((s, n) => <i key={n} className={n <= step ? 'on' : ''} />)}
              <span>{cur.place} · step {step + 1} of 3</span>
            </div>
          </div>

          <div className="ride-map">
            <svg viewBox="0 0 360 620" preserveAspectRatio="xMidYMid meet" role="img" aria-label="A runner on a bicycle riding along a winding road">
              <defs>
                <linearGradient id="beam" x1="0" x2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <filter id="gl"><feGaussianBlur stdDeviation="3.5" /></filter>
              </defs>
              {/* road */}
              <path d={ROAD} stroke="rgba(120,160,255,.22)" strokeWidth="46" fill="none" strokeLinecap="round" />
              <path d={ROAD} stroke="#07185f" strokeWidth="38" fill="none" strokeLinecap="round" />
              <path ref={road} d={ROAD} stroke="rgba(255,255,255,.5)" strokeWidth="2" strokeDasharray="10 12" fill="none" />
              {/* progress trail */}
              <g ref={trail}>
                <path d={ROAD} stroke="#10B981" strokeWidth="9" fill="none" strokeLinecap="round" filter="url(#gl)" opacity=".85" />
                <path d={ROAD} stroke="#86efac" strokeWidth="4" fill="none" strokeLinecap="round" />
              </g>

              {/* stops */}
              {pts.map((pt, n) => (
                <g key={n} transform={`translate(${pt.x} ${pt.y})`} className={`stop ${n <= step ? 'on' : ''}`}>
                  <circle r="19" className="halo" />
                  <circle r="13" className="core" />
                  {n === 2
                    ? <path d="M-4 -6 V6 M-4 -6 H6 L3 -3 L6 0 H-4" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    : <circle r="4.5" fill="#fff" />}
                  <text x="26" y="4" textAnchor="start" className="stop-t">{STEPS[n].title}</text>
                </g>
              ))}

              {/* bike */}
              <g ref={bike}>
                <path d="M46 0 L170 -46 L170 46 Z" fill="url(#beam)" />
                <BicycleTop scale={1.9} />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
