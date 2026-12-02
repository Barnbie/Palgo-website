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

const VB_W = 360, VB_H = 620, BIKE_BOX = 380;   // bike overlay is a 380 x 380 box centred on the bike

export default function RouteRide() {
  const sec = useRef(null);
  const stage = useRef(null);
  const road = useRef(null);
  const trailA = useRef(null);
  const trailB = useRef(null);
  const bike = useRef(null);
  const [step, setStep] = useState(0);
  const [pts, setPts] = useState([]);

  const S = useRef({
    table: null,        // sampled road: x, y, angle
    len: 0,
    target: 0,          // where the scroll says the bike should be
    cur: 0,             // where the bike is drawn (eased toward target)
    raf: 0, last: 0,
    scale: 1, ox: 0, oy: 0,
    step: 0,
  });

  /* draw the bike + trail at progress p (0..1). Only transforms and one dash offset are touched. */
  const draw = (p) => {
    const st = S.current, T = st.table; if (!T) return;
    const f = p * (T.n - 1), i = Math.min(T.n - 2, Math.floor(f)), k = f - i;
    const x = T.x[i] + (T.x[i + 1] - T.x[i]) * k;
    const y = T.y[i] + (T.y[i + 1] - T.y[i]) * k;
    const a = T.a[i] + (T.a[i + 1] - T.a[i]) * k;
    const half = (BIKE_BOX / 2) * st.scale;
    if (bike.current) bike.current.style.transform =
      `translate3d(${(st.ox + x * st.scale - half).toFixed(2)}px, ${(st.oy + y * st.scale - half).toFixed(2)}px, 0) rotate(${a.toFixed(2)}deg)`;
    const off = String(st.len * (1 - p));
    if (trailA.current) trailA.current.style.strokeDashoffset = off;
    if (trailB.current) trailB.current.style.strokeDashoffset = off;
    const s2 = p >= 0.97 ? 2 : p >= 0.48 ? 1 : 0;
    if (s2 !== st.step) { st.step = s2; setStep(s2); }
  };

  /* ease the drawn position toward the scroll position, frame-rate independent */
  const loop = (t) => {
    const st = S.current;
    const dt = Math.min(0.05, (t - (st.last || t)) / 1000); st.last = t;
    const k = 1 - Math.exp(-dt / 0.11);
    st.cur += (st.target - st.cur) * k;
    if (Math.abs(st.target - st.cur) < 0.0003) st.cur = st.target;
    draw(st.cur);
    if (st.cur !== st.target) st.raf = requestAnimationFrame(loop); else { st.raf = 0; st.last = 0; }
  };
  const kick = () => { const st = S.current; if (!st.raf) st.raf = requestAnimationFrame(loop); };

  /* measure: sample the road once, and keep the overlay aligned with the SVG's fitted box */
  useEffect(() => {
    const p = road.current, box = stage.current; if (!p || !box) return;
    const L = p.getTotalLength(), N = 900;
    const x = new Float32Array(N), y = new Float32Array(N), a = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const d = (L * i) / (N - 1);
      const q = p.getPointAtLength(d);
      const q0 = p.getPointAtLength(Math.max(0, d - 6)), q1 = p.getPointAtLength(Math.min(L, d + 6));
      x[i] = q.x; y[i] = q.y; a[i] = Math.atan2(q1.y - q0.y, q1.x - q0.x) * 180 / Math.PI;
    }
    for (let i = 1; i < N; i++) { while (a[i] - a[i - 1] > 180) a[i] -= 360; while (a[i] - a[i - 1] < -180) a[i] += 360; }
    const st = S.current; st.table = { x, y, a, n: N }; st.len = L;
    p.style.strokeDasharray = ''; 
    [trailA.current, trailB.current].forEach(t => { if (t) { t.style.strokeDasharray = String(L); t.style.strokeDashoffset = String(L); } });
    setPts(STEPS.map(s => { const f = s.at * (N - 1), i = Math.min(N - 2, Math.floor(f)); return { x: x[i], y: y[i] }; }));

    const fit = () => {
      const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
      const sc = Math.min(w / VB_W, h / VB_H);
      st.scale = sc; st.ox = (w - VB_W * sc) / 2; st.oy = (h - VB_H * sc) / 2;
      if (bike.current) { bike.current.style.width = bike.current.style.height = `${BIKE_BOX * sc}px`; }
      draw(st.cur);
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(box);
    return () => { ro.disconnect(); cancelAnimationFrame(st.raf); st.raf = 0; };
  }, []); // eslint-disable-line

  useScrollProgress(sec, (raw) => {
    const st = S.current;
    const prog = reducedMotion() ? 1 : Math.min(1, Math.max(0, (raw - 0.06) / 0.86));
    st.target = prog;
    if (reducedMotion()) { st.cur = prog; draw(prog); } else kick();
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
            <div className="ride-stage" ref={stage}>
            <svg viewBox="0 0 360 620" preserveAspectRatio="xMidYMid meet" role="img" aria-label="A runner on a bicycle riding along a winding road">
              <defs>
              </defs>
              {/* road */}
              <path d={ROAD} stroke="rgba(120,160,255,.22)" strokeWidth="46" fill="none" strokeLinecap="round" />
              <path d={ROAD} stroke="#07185f" strokeWidth="38" fill="none" strokeLinecap="round" />
              <path ref={road} d={ROAD} stroke="rgba(255,255,255,.5)" strokeWidth="2" strokeDasharray="10 12" fill="none" />
              {/* progress trail */}
              <g>
                <path ref={trailA} d={ROAD} stroke="rgba(16,185,129,.38)" strokeWidth="14" fill="none" strokeLinecap="round" />
                <path ref={trailB} d={ROAD} stroke="#86efac" strokeWidth="4" fill="none" strokeLinecap="round" />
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

            </svg>
            {/* bike: its own compositor layer, moved with transforms only */}
            <div className="ride-bike" ref={bike} aria-hidden="true">
              <svg viewBox="-190 -190 380 380" width="100%" height="100%">
                <defs>
                  <linearGradient id="beam" x1="0" x2="1">
                    <stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M46 0 L170 -46 L170 46 Z" fill="url(#beam)" />
                <BicycleTop scale={1.9} />
              </svg>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
