import React, { useState, useRef, useEffect } from 'react';
import { SCREENS } from '../config/screens';
import { P } from './Icons';

/* ── In-app screens, modelled on the Palgo Figma design. Real screenshots in /public/screens override them. ── */
const Ico = {
  home: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  errands: <><circle cx="5.5" cy="16.5" r="3.6" /><circle cx="18.5" cy="16.5" r="3.6" /><path d="M5.5 16.5l3.6-6.4h5.4l4 6.4M9.1 10.1L8 7.5H6M12.2 16.5l2.3-6.4M13.5 7.5h2.2" /></>,
  wallet: <path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l2-3h12M16 14h3" />,
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />,
  bell: <path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
  search: <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" />,
  back: <path d="M15 5l-7 7 7 7" />,
  send: <path d="M3 11l18-8-8 18-2-8z" />,
  warn: <path d="M12 3l10 18H2zM12 10v5M12 18v.5" />,
};
const I = ({ n, s = '1.1em', w = 2 }) => (
  <svg className="fa-i" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">{Ico[n]}</svg>
);
const Face = ({ c = 'linear-gradient(135deg,#1e3a8a,#3b82f6)', size }) => (
  <span className="fa-face" style={{ background: c, width: size, height: size }}>
    <svg viewBox="0 0 24 24" width="62%" height="62%" fill="#fff" aria-hidden="true"><path d={P.person} /></svg>
  </span>
);
const Status = () => (
  <div className="fa-status"><b>11:30</b>
    <span><svg width="1.2em" height=".8em" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5" width="3" height="7" rx=".8"/><rect x="10" y="2" width="3" height="10" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/></svg><i className="fa-batt" /></span>
  </div>
);
const NAV_FILL = {
  home: 'M12 3l9 7.5V21h-6v-6H9v6H3V10.5z',
  errands: 'M15.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 12a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7zM10.8 10.5l2.4-2.4.8.8c1.3 1.3 3 2.1 5.1 2.1V9c-1.5 0-2.7-.6-3.6-1.5l-1.9-1.9c-.5-.4-1-.6-1.6-.6s-1.1.2-1.4.6L7.8 8.4c-.4.4-.6.9-.6 1.4 0 .6.2 1.1.6 1.4L11 14v5h2v-6.2l-2.2-2.3zM19 12a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z',
  wallet: P.wallet,
  user: P.person,
};
const NAV_LINE = {
  home: <path d="M3.5 10.5L12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z" />,
  errands: <><circle cx="5.5" cy="16.5" r="3.6" /><circle cx="18.5" cy="16.5" r="3.6" /><path d="M5.5 16.5l3.6-6.4h5.4l4 6.4M9.1 10.1L8 7.5H6M12.2 16.5l2.3-6.4M13.5 7.5h2.2" /></>,
  wallet: <path d="M4 7.5h14.5A1.5 1.5 0 0 1 20 9v9.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 18.5zM4 7.5V6a1.5 1.5 0 0 1 1.5-1.5H16M15.5 14h4.5" />,
  user: <><circle cx="12" cy="8" r="3.8" /><path d="M4.5 20.5c.6-3.6 3.7-5.5 7.5-5.5s6.9 1.9 7.5 5.5z" /></>,
};
const Nav = ({ on = 'home' }) => (
  <div className="fa-nav">
    {[['home', 'Home'], ['errands', 'Errands'], ['wallet', 'Wallet'], ['user', 'Profile']].map(([k, l]) => (
      <div key={k} className={k === on ? 'on' : ''}>
        {k === on
          ? <svg className="fa-i fill" width="1.5em" height="1.5em" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd"><path d={NAV_FILL[k]} /></svg>
          : <svg className="fa-i" width="1.5em" height="1.5em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{NAV_LINE[k]}</svg>}
        <em>{l}</em>
      </div>
    ))}
  </div>
);
const Handle = () => <i className="fa-handle" />;

/* A stylised Lagos map in the app's soft green and blue */
const MapSvg = ({ route = false, pins = true, pulse = true }) => (
  <svg className="fa-mapsvg" viewBox="0 0 200 260" preserveAspectRatio="xMidYMid slice">
    <rect width="200" height="260" fill="#DCF3E3" />
    <path d="M0 190 C 40 175 70 200 110 195 S 175 175 200 150 V260 H0z" fill="#A9D8F2" />
    <path d="M120 260 C 130 225 160 215 200 218 V260z" fill="#8CCBEE" />
    <g fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
      <path d="M-5 60 C 40 70 70 40 120 55 S 180 40 205 30" /><path d="M30 -5 C 40 50 20 90 45 140 S 70 190 62 215" />
      <path d="M100 -5 C 95 40 115 80 100 120 S 125 170 140 200" /><path d="M150 -5 C 155 50 140 90 170 120 S 190 150 205 160" />
      <path d="M-5 120 C 40 115 80 130 130 118 S 175 105 205 100" />
    </g>
    <g fill="none" stroke="#C5E4CD" strokeWidth="1.2"><path d="M10 20 L90 35 L120 12" /><path d="M60 150 L95 165 L130 150" /><path d="M160 60 L190 80" /><path d="M5 95 L45 100" /></g>
    <g fontFamily="Bricolage Grotesque Variable,sans-serif" fill="#5b6b7e"><text x="14" y="128" fontSize="9" fontWeight="700">Agege</text><text x="62" y="200" fontSize="11" fontWeight="700" fill="#3d4d60">Lagos</text><text x="118" y="42" fontSize="6.5">Ikorodu</text><text x="130" y="140" fontSize="6.5">Ojota</text></g>
    {route && <>
      <path className="fa-route-bg" d="M100 205 C 98 170 118 150 104 122 S 122 80 140 62" fill="none" stroke="#2563EB" strokeWidth="4.5" strokeLinecap="round" opacity=".25" />
      <path className="fa-route" d="M100 205 C 98 170 118 150 104 122 S 122 80 140 62" fill="none" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="4 5" />
    </>}
    {pins && <>
      <g className="fa-pin" style={{ animationDelay: '.1s' }}><circle cx="52" cy="62" r="7" fill="#8B5CF6" /><circle cx="52" cy="62" r="2.6" fill="#fff" /></g>
      <g className="fa-pin" style={{ animationDelay: '.3s' }}><circle cx="150" cy="95" r="7" fill="#EC4899" /><circle cx="150" cy="95" r="2.6" fill="#fff" /></g>
      <g className="fa-pin" style={{ animationDelay: '.5s' }}><circle cx="140" cy="62" r="7" fill="#10B981" /><circle cx="140" cy="62" r="2.6" fill="#fff" /></g>
      <g className="fa-pin" style={{ animationDelay: '.7s' }}><circle cx="34" cy="165" r="7" fill="#F59E0B" /><circle cx="34" cy="165" r="2.6" fill="#fff" /></g>
    </>}
    {pulse && <g><circle className="fa-pulse" cx="100" cy="205" r="9" fill="#2563EB" /><circle cx="100" cy="205" r="4.2" fill="#2563EB" stroke="#fff" strokeWidth="1.6" /></g>}
  </svg>
);

function HomeScreen() {
  const chips = ['Car wash', 'Groceries', 'Laundry', 'Bills', 'Queue'];
  const rec = [['Wash my car, Lekki', '₦5,000', 'Done'], ['Supermarket run', '₦4,000', 'Active']];
  return (
    <div className="fa fa-home">
      <div className="fa-map"><MapSvg /></div>
      <Status />
      <span className="fa-circ fa-av"><Face size="100%" /></span>
      <span className="fa-circ fa-bell"><I n="bell" /><i className="fa-dot" /></span>
      <div className="fa-sheet">
        <Handle />
        <div className="fa-search"><I n="search" s="1.05em" /><span className="fa-type">What errand do you need?</span></div>
        <h6>Popular Services</h6>
        <div className="fa-chips">{chips.map((c, i) => <span key={c} style={{ animationDelay: `${.4 + i * .12}s` }}>{c}</span>)}</div>
        <h6>Recent Errands</h6>
        {rec.map(([t, p, st], i) => (
          <div className="fa-row" key={t} style={{ animationDelay: `${.9 + i * .15}s` }}>
            <span className="fa-ric"><I n="errands" s="1em" /></span><div><b>{t}</b><small>{p}</small></div><em className={st === 'Done' ? 'g' : ''}>{st}</em>
          </div>
        ))}
      </div>
      <Nav on="home" />
    </div>
  );
}

function PostScreen() {
  return (
    <div className="fa fa-lav">
      <Status />
      <div className="fa-top"><I n="back" s="1em" /></div>
      <h5 className="fa-title">Post an Errand</h5>
      <div className="fa-form">
        <label>What do you need done?</label>
        <div className="fa-field tall"><span className="fa-type slow">Wash my car at home before 4pm</span></div>
        <label>Your price</label>
        <div className="fa-field"><b className="fa-num">₦4,000</b></div>
        <label>Location</label>
        <div className="fa-field"><span>Lekki Phase 1</span></div>
        <label>When</label>
        <div className="fa-field"><span>Today, 2:00 PM</span></div>
      </div>
      <div className="fa-btn fa-glow">Proceed</div>
      <i className="fa-home-bar" />
    </div>
  );
}

function ErrandCard({ t = 'Grocery run', p = '₦5,000', d = 0, ok }) {
  return (
    <div className={`fa-ecard ${ok ? 'act' : ''}`} style={{ animationDelay: `${d}s` }}>
      <div className="l"><b>{t}</b><span>1.2km away</span></div>
      <div className="l"><strong>{p}</strong><span>2hrs ago</span></div>
      <div className="b"><i className="g">{ok ? 'Completed' : 'Decline'}</i><i className="bl">{ok ? 'View Details' : 'Accept'}</i></div>
    </div>
  );
}
function OffersScreen() {
  return (
    <div className="fa fa-home fa-short">
      <div className="fa-map"><MapSvg pins pulse={false} /></div>
      <Status />
      <span className="fa-circ fa-av"><Face size="100%" /></span>
      <span className="fa-circ fa-bell"><I n="bell" /><i className="fa-dot" /></span>
      <span className="fa-tag">₦5,000</span>
      <div className="fa-sheet tall">
        <Handle />
        <h6>Active Errands</h6>
        <ErrandCard ok d={.1} />
        <h6>Available Errands</h6>
        <ErrandCard d={.4} />
        <ErrandCard t="Car wash" p="₦3,500" d={.7} />
      </div>
      <Nav on="errands" />
    </div>
  );
}

function TrackScreen() {
  return (
    <div className="fa fa-home fa-track">
      <div className="fa-map"><MapSvg route /></div>
      <Status />
      <span className="fa-circ fa-av"><Face size="100%" /></span>
      <span className="fa-circ fa-bell"><I n="bell" /></span>
      <div className="fa-sheet tall">
        <Handle />
        <div className="fa-eta"><b>Pal is <span className="fa-min" /> min away from you</b><small>John Doe Chijioke</small></div>
        <div className="fa-acts">
          <div><span className="c"><I n="phone" s="1.2em" /></span><em>Contact Pal</em></div>
          <div><span className="c photo"><Face c="linear-gradient(135deg,#0f766e,#14b8a6)" size="100%" /></span><em className="rate">★ 4.45</em></div>
          <div><span className="c"><I n="shield" s="1.2em" /></span><em>Safety</em></div>
        </div>
        <div className="fa-on"><i /> Pal is on the way<small>Estimated arrival: 10 mins</small></div>
        <div className="fa-kv"><small>Your current service</small><p>Help me buy food</p><p>Lekki Phase 1</p><p>₦2,500</p></div>
      </div>
      <Nav on="home" />
    </div>
  );
}

function WalletScreen() {
  const rows = [['from John Doe', '+₦10,000', '#0f172a'], ['to John Doe', '-₦5,000', '#7C3AED'], ['from John Doe', '+₦10,000', '#EA580C']];
  return (
    <div className="fa fa-lav">
      <Status />
      <div className="fa-hello"><span className="fa-pillhello"><Face size="1.7em" /> Hello John Doe</span><span className="fa-circ sm"><I n="bell" s=".95em" /></span></div>
      <div className="fa-balance">
        <small>Wallet Balance</small>
        <strong className="fa-count">₦100,000.00</strong>
        <span className="fa-wd">Withdraw</span>
        <i className="leaf" />
      </div>
      <div className="fa-th"><b>Transactions</b><u>View All</u></div>
      {rows.map(([t, a, c], i) => (
        <div className="fa-tx" key={i} style={{ animationDelay: `${.3 + i * .18}s` }}>
          <span className="fa-ric" style={{ background: c }} /><div><b>{t}</b><small>Transfer · ₦0,100 · 2:30PM</small></div>
          <div className="r"><strong className={a[0] === '-' ? 'neg' : ''}>{a}</strong><em className={a[0] === '-' ? 'neg' : ''}>{a[0] === '-' ? 'Debit' : 'Credit'}</em></div>
        </div>
      ))}
      <div className="fa-promo"><span>10% discount on your first Errand</span></div>
      <Nav on="wallet" />
    </div>
  );
}

function DoneScreen() {
  return (
    <div className="fa fa-lav fa-center">
      <Status />
      <div className="fa-check"><svg viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="18" fill="#10B981" /><path className="fa-tick" d="M18 33l10 10 19-22" fill="none" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" /></svg><i className="ring" /></div>
      <h5 className="fa-title c">Errand Complete</h5>
      <p className="fa-sub">Both sides confirmed. Payment Received.</p>
      <div className="fa-recv"><small>Payment Received</small><strong className="fa-count">+₦4,500</strong><span>Groceries for Ada</span></div>
      <div className="fa-btn fa-glow">Back to Home</div>
      <i className="fa-home-bar" />
    </div>
  );
}

function PayScreen() {
  return (
    <div className="fa fa-lav fa-center">
      <Status />
      <h5 className="fa-title c">Make Payment</h5>
      <div className="fa-check sm"><svg viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="18" fill="#10B981" /><path className="fa-tick" d="M18 33l10 10 19-22" fill="none" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
      <p className="fa-line">Errand: Help me water my garden</p>
      <p className="fa-line">Payment Amount: ₦2,500</p>
      <p className="fa-line mt">Pay to this Account:</p>
      <div className="fa-bank">
        <p>Bank: Wema Bank</p><p>Account No: 8012345678</p><p>Name: Errandpal - John Eze</p>
        <div className="b"><i className="g">Copy</i><i className="bl">Share</i></div>
      </div>
      <p className="fa-warn"><I n="warn" s="1em" /> Confirm after transfer</p>
      <div className="fa-btn ghost">I have made payment</div>
      <i className="fa-home-bar" />
    </div>
  );
}

function ChatScreen() {
  const m = ['I need someone to help me water all the plants in my backyard.', 'About 20 potted plants. Should take 30mins.', 'I am 10 minutes away. On my way now.'];
  return (
    <div className="fa fa-lav">
      <Status />
      <div className="fa-top"><I n="back" s="1em" /></div>
      <div className="fa-chead"><b>John Doe Chijioke</b><span className="fa-circ call"><I n="phone" s=".95em" /></span></div>
      <p className="fa-date">Dec 20, 2025</p>
      <div className="fa-msgs">{m.map((t, i) => <div key={i} className={`fa-msg ${i % 2 ? 'me' : ''}`} style={{ animationDelay: `${.2 + i * .7}s` }}>{t}</div>)}</div>
      <div className="fa-compose"><span>Type a message...</span><b><I n="send" s=".95em" /></b></div>
      <i className="fa-home-bar" />
    </div>
  );
}

const DUMMY = { home: HomeScreen, post: PostScreen, offers: OffersScreen, map: TrackScreen, wallet: WalletScreen, done: DoneScreen, pay: PayScreen, chat: ChatScreen };
export const ErrandCardExport = ErrandCard;

/* A screen = your image if it exists, otherwise the dummy */
export function Screen({ name }) {
  const [broken, setBroken] = useState(false);
  const Dummy = DUMMY[name] || HomeScreen;
  if (broken || !SCREENS[name]) return <Dummy />;
  return <img className="screen-img" src={SCREENS[name]} alt="" draggable="false" onError={() => setBroken(true)} />;
}

function useLive() {
  const ref = useRef(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setLive(true); return; }
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: '120px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, live];
}

export default function Phone({ screen = 'home', className = '', children, style }) {
  /* in-screen animations only run while the phone is on screen */
  const [ref, live] = useLive();
  return (
    <div ref={ref} className={`phone ${live ? 'is-live' : ''} ${className}`} style={style}>
      <div className="phone-btn b1" /><div className="phone-btn b2" /><div className="phone-btn b3" />
      <div className="phone-screen">
        <div className="phone-island" />
        {children || <Screen name={screen} />}
      </div>
    </div>
  );
}
