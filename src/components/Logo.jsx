import React, { useState } from 'react';

/* Looks in /public for Header-logo.* (navbar) or Footer-logo.* (footer).
   Tries svg, png, webp, jpg in that order. If none exist, shows the "P" mark. */
const EXT = ['svg', 'png', 'webp', 'jpg'];

export default function Logo({ light = false, variant = 'Header', size }) {
  size = size || (variant === 'Footer' ? 32 : 20);
  const [i, setI] = useState(0);
  const missing = i >= EXT.length;
  return (
    <span className={`logo ${light ? 'logo-light' : ''}`}>
      {missing ? (
        <>
          <span className="logo-mark" style={{ width: size, height: size, fontSize: size * 0.48 }}>P</span>
          <span className="logo-word">Palgo</span>
        </>
      ) : (
        <img key={i} src={`/${variant}-logo.${EXT[i]}`} alt="Palgo" style={{ height: size, width: 'auto' }}
          onError={() => setI(i + 1)} />
      )}
    </span>
  );
}
