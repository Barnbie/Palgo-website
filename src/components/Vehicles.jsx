import React from 'react';

/* Top-down bicycle with rider. Faces +x so it can be rotated along any path. */
export function BicycleTop({ scale = 1 }) {
  return (
    <g transform={`scale(${scale})`}>
      {/* wheels */}
      <ellipse cx="-21" cy="0" rx="11.5" ry="2.6" fill="#0f172a" />
      <ellipse cx="21" cy="0" rx="11.5" ry="2.6" fill="#0f172a" />
      {/* frame */}
      <line x1="-21" y1="0" x2="19" y2="0" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      {/* backpack */}
      <rect x="-15" y="-6.5" width="11" height="13" rx="3" fill="#10B981" stroke="#fff" strokeWidth="1.2" />
      {/* arms to handlebar */}
      <line x1="3" y1="-5.5" x2="14" y2="-9" stroke="#1D4ED8" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="3" y1="5.5" x2="14" y2="9" stroke="#1D4ED8" strokeWidth="3.4" strokeLinecap="round" />
      {/* handlebar */}
      <line x1="14" y1="-11.5" x2="14" y2="11.5" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
      {/* torso + helmet */}
      <ellipse cx="-3" cy="0" rx="8.5" ry="7" fill="#1D4ED8" />
      <circle cx="4.5" cy="0" r="5" fill="#fff" />
      <path d="M2.5 -4.2 Q8.6 0 2.5 4.2" stroke="#10B981" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </g>
  );
}
