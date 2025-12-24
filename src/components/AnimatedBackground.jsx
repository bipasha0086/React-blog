import React, { useEffect, useRef, useState } from 'react';

/**
 * AnimatedBackground
 * A fixed, full-screen animated gradient background with soft lavender hues.
 * Uses requestAnimationFrame for smooth angle animation and gentle palette cycling.
 */
const palettes = [
  ['#E0F2FE', '#FDE2E4', '#DBEAFE'], // soft blue-pink
  ['#BAE6FD', '#FFC2D1', '#93C5FD'], // vibrant blue-pink
  ['#D1E7FF', '#FFD6E0', '#B4D4FF'], // pastel blue-pink
  ['#C7E0FF', '#FFCCD5', '#A8D5FF'], // light blue-rose
];

function lerpColor(a, b, t) {
  const pa = a.match(/#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i);
  const pb = b.match(/#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i);
  if (!pa || !pb) return a;
  const ca = [parseInt(pa[1], 16), parseInt(pa[2], 16), parseInt(pa[3], 16)];
  const cb = [parseInt(pb[1], 16), parseInt(pb[2], 16), parseInt(pb[3], 16)];
  const c = ca.map((v, i) => Math.round(v + (cb[i] - v) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

const AnimatedBackground = () => {
  const rafRef = useRef(null);
  const [angle, setAngle] = useState(120);
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [blendT, setBlendT] = useState(0);

  useEffect(() => {
    let lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000); // clamp delta
      lastTime = now;

      // rotate gradient angle slowly
      setAngle((prev) => (prev + dt * 10) % 360); // ~10 deg/sec

      // crossfade palettes slowly
      setBlendT((prev) => {
        const next = prev + dt * 0.05; // full blend ~20s
        if (next >= 1) {
          setPaletteIndex((pi) => (pi + 1) % palettes.length);
          return 0;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const base = palettes[paletteIndex];
  const next = palettes[(paletteIndex + 1) % palettes.length];
  const c1 = lerpColor(base[0], next[0], blendT);
  const c2 = lerpColor(base[1], next[1], blendT);
  const c3 = lerpColor(base[2], next[2], blendT);

  const style = {
    background: `linear-gradient(${angle}deg, ${c1} 0%, ${c2} 50%, ${c3} 100%)`,
  };

  return <div className="animated-bg" aria-hidden="true" style={style} />;
};

export default AnimatedBackground;
