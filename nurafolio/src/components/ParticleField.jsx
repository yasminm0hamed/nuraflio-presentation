import { motion, useReducedMotion } from 'framer-motion';

// Deterministic pseudo-random so the layout is stable between renders.
const rand = (seed) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

// The first five mirror the particles in the original design; the rest add depth.
const BASE = [
  { top: 25, left: 88, size: 10, tone: 'primary' },
  { top: 33, left: 18, size: 12, tone: 'secondary' },
  { top: 75, left: 78, size: 8, tone: 'primary' },
  { top: 62, left: 10, size: 10, tone: 'primary' },
  { top: 18, left: 42, size: 8, tone: 'secondary' },
];
const EXTRA = Array.from({ length: 9 }, (_, i) => ({
  top: 8 + rand(i + 1) * 84,
  left: 4 + rand(i + 21) * 92,
  size: 3 + Math.round(rand(i + 41) * 4),
  tone: i % 3 === 0 ? 'secondary' : 'primary',
}));
const PARTICLES = [...BASE, ...EXTRA].map((p, i) => ({
  ...p,
  delay: (i * 0.7) % 5,
  duration: 5 + (i % 4) * 1.4,
  rise: 14 + (i % 3) * 8,
}));

/** Soft glowing particles drifting upward. Hidden entirely for reduced-motion users. */
export default function ParticleField() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div className="particles" aria-hidden="true">
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className={`particle particle--${p.tone}`}
          style={{ top: `${p.top}%`, left: `${p.left}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -p.rise, 0], x: [0, 8, 0], opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
