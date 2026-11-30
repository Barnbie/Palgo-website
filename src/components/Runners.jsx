import React from 'react';

/* Two friendly runner illustrations (front view, 240 x 440).
   Swap these for your own illustrations or photos any time. */
const OUT = '#1b0f0a';

export function RunnerMale() {
  const skin = '#7B4B2A';
  return (
    <svg viewBox="0 0 240 440" className="runner-svg" aria-label="Male runner">
      <ellipse cx="120" cy="420" rx="64" ry="9" fill="#000" opacity=".25" />
      {/* legs */}
      <path d="M90 250 L118 250 L116 406 L90 406 Z" fill="#16225B" />
      <path d="M122 250 L150 250 L150 406 L124 406 Z" fill="#16225B" />
      <rect x="82" y="402" width="38" height="16" rx="8" fill="#fff" /><rect x="120" y="402" width="38" height="16" rx="8" fill="#fff" />
      <rect x="82" y="411" width="38" height="7" rx="3.5" fill="#cbd5e1" /><rect x="120" y="411" width="38" height="7" rx="3.5" fill="#cbd5e1" />
      {/* torso */}
      <path d="M70 152 Q70 138 86 136 L154 136 Q170 138 170 152 L166 270 Q166 276 160 276 L80 276 Q74 276 74 270 Z" fill="#2563EB" />
      <path d="M80 138 L106 138 L112 276 L78 276 Q74 276 74 270 L72 152 Q72 142 80 138Z" fill="#10B981" />
      <path d="M160 138 L134 138 L128 276 L162 276 Q166 276 166 270 L168 152 Q168 142 160 138Z" fill="#10B981" />
      <rect x="75" y="212" width="36" height="6" fill="#fff" opacity=".85" /><rect x="129" y="212" width="36" height="6" fill="#fff" opacity=".85" />
      <circle cx="92" cy="168" r="8" fill="#fff" /><text x="92" y="172" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669" fontFamily="Bricolage Grotesque Variable, sans-serif">P</text>
      {/* left arm relaxed */}
      <path d="M72 150 L54 198 L76 208 L92 160Z" fill="#2563EB" />
      <line x1="62" y1="204" x2="55" y2="262" stroke={skin} strokeWidth="20" strokeLinecap="round" />
      <circle cx="54" cy="270" r="10.5" fill={skin} />
      {/* right arm with shopping bag */}
      <path d="M168 150 L186 198 L164 208 L148 160Z" fill="#2563EB" />
      <line x1="178" y1="204" x2="186" y2="262" stroke={skin} strokeWidth="20" strokeLinecap="round" />
      <path d="M176 278 Q188 252 200 278" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M168 276 L216 276 L222 344 Q222 352 214 352 L170 352 Q162 352 162 344 Z" fill="#fff" />
      <path d="M168 276 L216 276 L219 300 L165 300 Z" fill="#10B981" />
      <circle cx="187" cy="270" r="10.5" fill={skin} />
      <path d="M176 318 Q192 332 208 318" stroke="#10B981" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* neck + head */}
      <rect x="108" y="122" width="24" height="22" rx="9" fill={skin} />
      <circle cx="88" cy="100" r="7" fill={skin} /><circle cx="152" cy="100" r="7" fill={skin} />
      <ellipse cx="120" cy="96" rx="31" ry="35" fill={skin} />
      {/* cap */}
      <path d="M88 86 Q90 52 120 50 Q150 52 152 86 Z" fill="#10B981" />
      <ellipse cx="120" cy="86" rx="36" ry="6.5" fill="#059669" />
      <circle cx="120" cy="68" r="8" fill="#fff" /><text x="120" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669" fontFamily="Bricolage Grotesque Variable, sans-serif">P</text>
      {/* face */}
      <path d="M100 96 Q108 91 116 95" stroke={OUT} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M124 95 Q132 91 140 96" stroke={OUT} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <circle cx="108" cy="104" r="3.2" fill={OUT} /><circle cx="132" cy="104" r="3.2" fill={OUT} />
      <path d="M120 106 Q117 114 121 116" stroke="#5a3219" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M106 122 Q120 135 134 122" stroke={OUT} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M110 125 Q120 132 130 125" stroke="#fff" strokeWidth="2" fill="none" opacity=".8" />
    </svg>
  );
}

export function RunnerFemale() {
  const skin = '#9A6340';
  return (
    <svg viewBox="0 0 240 440" className="runner-svg" aria-label="Female runner">
      <ellipse cx="120" cy="420" rx="64" ry="9" fill="#000" opacity=".25" />
      {/* hair behind */}
      <circle cx="120" cy="74" r="48" fill="#1a1210" />
      <path d="M78 90 Q70 150 84 170 L96 140 Z" fill="#1a1210" /><path d="M162 90 Q170 150 156 170 L144 140 Z" fill="#1a1210" />
      {/* legs */}
      <path d="M92 252 L118 252 L116 406 L92 406 Z" fill="#2B2F7A" />
      <path d="M122 252 L148 252 L148 406 L124 406 Z" fill="#2B2F7A" />
      <rect x="84" y="402" width="38" height="16" rx="8" fill="#fff" /><rect x="118" y="402" width="38" height="16" rx="8" fill="#fff" />
      <rect x="84" y="411" width="38" height="7" rx="3.5" fill="#cbd5e1" /><rect x="118" y="411" width="38" height="7" rx="3.5" fill="#cbd5e1" />
      {/* torso */}
      <path d="M76 152 Q76 138 90 136 L150 136 Q164 138 164 152 L156 208 L160 272 Q160 278 154 278 L86 278 Q80 278 80 272 L84 208 Z" fill="#2563EB" />
      <path d="M84 138 L106 138 L112 278 L86 278 Q80 278 80 272 L84 208 L76 152 Q76 142 84 138Z" fill="#10B981" />
      <path d="M156 138 L134 138 L128 278 L154 278 Q160 278 160 272 L156 208 L164 152 Q164 142 156 138Z" fill="#10B981" />
      <rect x="80" y="216" width="32" height="6" fill="#fff" opacity=".85" /><rect x="128" y="216" width="32" height="6" fill="#fff" opacity=".85" />
      <circle cx="94" cy="168" r="8" fill="#fff" /><text x="94" y="172" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669" fontFamily="Bricolage Grotesque Variable, sans-serif">P</text>
      {/* left arm waving */}
      <path d="M78 150 L54 186 L72 202 L94 162Z" fill="#2563EB" />
      <line x1="60" y1="192" x2="42" y2="138" stroke={skin} strokeWidth="19" strokeLinecap="round" />
      <circle cx="40" cy="128" r="10.5" fill={skin} />
      {/* right arm holding phone */}
      <path d="M162 150 L184 192 L164 206 L146 162Z" fill="#2563EB" />
      <line x1="176" y1="200" x2="152" y2="216" stroke={skin} strokeWidth="18" strokeLinecap="round" />
      <rect x="134" y="192" width="22" height="38" rx="5" fill="#0f172a" /><rect x="137" y="196" width="16" height="30" rx="3" fill="#3B82F6" />
      <circle cx="149" cy="222" r="9" fill={skin} />
      {/* neck + head */}
      <rect x="108" y="122" width="24" height="22" rx="9" fill={skin} />
      <circle cx="88" cy="102" r="6.5" fill={skin} /><circle cx="152" cy="102" r="6.5" fill={skin} />
      <circle cx="88" cy="112" r="3.4" fill="#F5C542" /><circle cx="152" cy="112" r="3.4" fill="#F5C542" />
      <ellipse cx="120" cy="98" rx="30" ry="34" fill={skin} />
      <path d="M92 86 Q96 58 120 56 Q144 58 148 86 Q138 72 120 72 Q102 72 92 86Z" fill="#1a1210" />
      <path d="M90 76 Q120 58 150 76" stroke="#10B981" strokeWidth="8" fill="none" strokeLinecap="round" />
      {/* face */}
      <path d="M101 96 Q108 91 115 95" stroke={OUT} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M125 95 Q132 91 139 96" stroke={OUT} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="108" cy="104" r="3.2" fill={OUT} /><circle cx="132" cy="104" r="3.2" fill={OUT} />
      <path d="M104 101 l-3 -2 M136 101 l3 -2" stroke={OUT} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M120 106 Q117 114 121 116" stroke="#6b3d22" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M107 122 Q120 134 133 122" stroke="#8a1f33" strokeWidth="3.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
