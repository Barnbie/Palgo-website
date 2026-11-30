import React, { useEffect, useRef, useState } from 'react';
import { Avatar } from '../components/Icons';
import { RunnerMale, RunnerFemale } from '../components/Runners';
import { Reveal, SplitWords, reducedMotion } from '../hooks/motion';

const PEOPLE = [
  { id: 'm', tab: 'Male runner', name: 'Tunde', age: 29, text: 'Quick, reliable and always on time. Happy to wash your car, shop your list or wait in a queue for you.', jobs: ['Car wash', 'Supermarket', 'Repairs', 'Queues'] },
  { id: 'f', tab: 'Female runner', name: 'Amaka', age: 27, text: 'Careful and friendly. Great with laundry, cleaning, shopping and anything that needs a little extra care.', jobs: ['Laundry', 'Cleaning', 'Shopping', 'Bills'] },
];

export default function RunnerTurntable() {
  const [angle, setAngle] = useState(0);
  const [drag, setDrag] = useState(false);
  const rot = useRef(0), vel = useRef(0), target = useRef(0), last = useRef(0), dragging = useRef(false);

  const active = ((Math.round(angle / 180) % 2) + 2) % 2;
  const p = PEOPLE[active];

  /* spring toward the nearest face, with a little inertia after a drag */
  useEffect(() => {
    let raf, t0 = performance.now();
    const loop = (t) => {
      const dt = Math.min(40, t - t0); t0 = t;
      if (!dragging.current) {
        if (Math.abs(vel.current) > 0.03) {
          rot.current += vel.current * dt;
          vel.current *= 0.93;
          target.current = Math.round(rot.current / 180) * 180;
        } else {
          rot.current += (target.current - rot.current) * (reducedMotion() ? 1 : 0.1);
        }
      }
      setAngle(rot.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const goTo = (i) => {
    const cur = Math.round(target.current / 180);
    const curFace = ((cur % 2) + 2) % 2;
    if (curFace !== i) target.current = (cur + (i > curFace ? 1 : -1)) * 180;
    vel.current = 0;
  };
  const step = (dir) => { target.current = (Math.round(target.current / 180) + dir) * 180; vel.current = 0; };

  const down = (e) => {
    if (e.target.closest('button')) return;          // let the arrows be clicked
    dragging.current = true; setDrag(true); vel.current = 0; last.current = e.clientX;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const move = (e) => {
    if (!dragging.current) return;
    const dx = e.clientX - last.current; last.current = e.clientX;
    rot.current += dx * 0.7; vel.current = dx * 0.014;
  };
  const up = () => {
    if (!dragging.current) return;
    dragging.current = false; setDrag(false);
    if (Math.abs(vel.current) < 0.03) target.current = Math.round(rot.current / 180) * 180;
  };

  return (
    <section className="blue-sec picker" id="runners">
      <div className="blue-glow" aria-hidden="true" />
      <div className="wrap picker-grid">
        <div className="picker-copy">
          <SplitWords text="Meet the people who run your errands" className="h2 on-blue" />
          <Reveal delay={120}>
            <p className="picker-lead">Women and men from your community run errands on Palgo. Spin the runner to meet them.</p>
          </Reveal>

          <Reveal delay={200}>
            <div className="seg two" role="tablist" aria-label="Runner">
              <span className="seg-thumb" style={{ transform: `translateX(${active * 100}%)` }} />
              {PEOPLE.map((x, n) => (
                <button key={x.id} role="tab" aria-selected={active === n} className={active === n ? 'on' : ''} onClick={() => goTo(n)}>{x.tab}</button>
              ))}
            </div>
          </Reveal>

          <div className="ride-info" key={p.id}>
            <div className="who"><Avatar tone={active === 1 ? 'g' : 'b'} size={44} /><h3>{p.name}, {p.age}</h3></div>
            <p>{p.text}</p>
            <div className="chips">{p.jobs.map(j => <span key={j}>{j}</span>)}</div>
            <small>Example profile for the design preview.</small>
          </div>
        </div>

        <Reveal variant="scale" delay={200} className="picker-stage">
          <div className="turntable" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            style={{ cursor: drag ? 'grabbing' : 'grab' }}>
            <div className="pad"><i /><i /><i /></div>
            <div className="person-wrap">
              <div className="person" style={{ transform: `perspective(1100px) rotateY(${angle}deg)` }}>
                <div className="face front"><RunnerMale /></div>
                <div className="face back"><RunnerFemale /></div>
              </div>
            </div>
            <button className="arrow l" aria-label="Previous runner" onClick={() => step(-1)}>‹</button>
            <button className="arrow r" aria-label="Next runner" onClick={() => step(1)}>›</button>
          </div>
          <p className="drag-hint"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8l4 4-4 4M7 8l-4 4 4 4M3 12h18"/></svg>Drag to turn</p>
        </Reveal>
      </div>
    </section>
  );
}
