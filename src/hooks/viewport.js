/* Stable viewport helpers.
   Mobile browsers grow and shrink the viewport while the address bar slides away, which makes anything
   measured in window.innerHeight (or vh) jump on the first scroll. We measure once and only update on a real
   change (rotation / width change), so layout and scroll maths stay still. */
let h = typeof window !== 'undefined' ? window.innerHeight : 800;
let w = typeof window !== 'undefined' ? window.innerWidth : 1200;

export const vh = () => h;

export function initViewport() {
  if (typeof window === 'undefined') return;
  const root = document.documentElement;
  const apply = () => root.style.setProperty('--svh', `${h / 100}px`);
  apply();
  window.addEventListener('resize', () => {
    const nh = window.innerHeight, nw = window.innerWidth;
    const touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (!touch || nw !== w || Math.abs(nh - h) > 160) { h = nh; w = nw; apply(); }
  }, { passive: true });
}

/* Resolves once fonts and images have loaded, so the entrance animations never run on top of layout shifts. */
export const ready = typeof window === 'undefined' ? Promise.resolve() : new Promise((res) => {
  let done = false;
  const go = () => { if (done) return; done = true; requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(res, 60))); };
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => window.addEventListener('load', r, { once: true }));
  Promise.all([loaded, document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()]).then(go);
  setTimeout(go, 1500);
});
