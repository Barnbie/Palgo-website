import React from 'react';
import { Fill, P } from '../components/Icons';

const ROW1 = [['Car wash', 'car'], ['Supermarket runs', 'cart'], ['Home repairs', 'wrench'], ['Housekeeper', 'home'], ['Laundry pickup', 'shirt'], ['Hairstylist', 'scissors'], ['Barber', 'pole'], ['Fuel refill', 'fuel']];
const ROW2 = [['Market runs', 'store'], ['Bill payments', 'receipt'], ['House cleaning', 'sparkle'], ['Queue and wait in line', 'users'], ['Pharmacy errands', 'medical'], ['Gift shopping', 'gift'], ['Document drop off', 'doc'], ['Anything else', 'star']];

function Row({ items, reverse }) {
  const list = [...items, ...items];
  return (
    <div className={`marquee ${reverse ? 'rev' : ''}`}>
      <div className="marquee-track">
        {list.map(([t, ic], i) => (<span key={i} className={`tag ${i % 2 ? 'g' : ''}`}><Fill d={P[ic]} s={20} />{t}</span>))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="marquee-sec" aria-label="Errands you can post">
      <p className="marquee-kicker">Any errand. Really.</p>
      <Row items={ROW1} />
      <Row items={ROW2} reverse />
    </section>
  );
}
