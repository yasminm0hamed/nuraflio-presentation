import { motion, useReducedMotion } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/team';
import { useTeamModal } from '../context/TeamModalContext';

const C = { x: 200, y: 200 };
// Orb coordinates come straight from the design's SVG (pentagon around the core).
const POSITIONS = {
  fatma: { x: 200, y: 54 },
  yasmin: { x: 338, y: 155 },
  habiba: { x: 285, y: 318 },
  akram: { x: 115, y: 318 },
  tarek: { x: 62, y: 155 },
};
const STROKE = { primary: '#22D3EE', secondary: '#0C8CE9' };
const fillBox = { transformBox: 'fill-box', transformOrigin: 'center' };
const ease = [0.16, 1, 0.3, 1];

/** Five glowing team orbs flying in and converging into the NuraFolio core. */
export default function HeroCore() {
  const reduce = useReducedMotion();
  const { openMember } = useTeamModal();

  return (
    <svg
      viewBox="0 0 400 400"
      className="hero-core"
      style={{ direction: 'ltr' }}
      role="group"
      aria-label="خمسة عناصر مضيئة تتجمع في نواة NuraFolio — اضغط على أي عنصر لتعرف صاحبه"
    >
      <defs>
        <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#0C8CE9" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#090D1A" stopOpacity="0" />
        </radialGradient>
        {/* userSpaceOnUse: an objectBoundingBox gradient disappears on perfectly vertical lines */}
        <linearGradient id="beamGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="400">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#0C8CE9" />
        </linearGradient>
        <filter id="softGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <circle cx="200" cy="200" r="160" fill="url(#coreGlow)" />
      <motion.circle
        cx="200" cy="200" r="128" fill="none" stroke="#2C3A55" strokeWidth="1" strokeDasharray="6 6"
        style={fillBox}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      />
      <circle cx="200" cy="200" r="78" fill="none" stroke="#22D3EE" strokeOpacity="0.25" strokeWidth="1" />

      {/* beams */}
      {TEAM_MEMBERS.map((m, i) => {
        const p = POSITIONS[m.id];
        return (
          <motion.line
            key={`beam-${m.id}`}
            x1={p.x} y1={p.y} x2={C.x} y2={C.y}
            stroke="url(#beamGrad)" strokeWidth="2" strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.75 }}
            transition={{ duration: 1.2, delay: 0.9 + i * 0.18, ease }}
          />
        );
      })}

      {/* energy pulses travelling from every orb into the core */}
      {!reduce &&
        TEAM_MEMBERS.map((m, i) => {
          const p = POSITIONS[m.id];
          return (
            <motion.circle
              key={`pulse-${m.id}`}
              cx={p.x} cy={p.y} r="3.5" fill="#E9ECEF"
              initial={{ opacity: 0 }}
              animate={{ x: [0, C.x - p.x], y: [0, C.y - p.y], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.2, delay: 2.4 + i * 0.45, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
            />
          );
        })}

      {/* orbs */}
      {TEAM_MEMBERS.map((m, i) => {
        const p = POSITIONS[m.id];
        const color = STROKE[m.accent];
        const onKey = (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openMember(m.id);
          }
        };
        return (
          <g key={m.id} transform={`translate(${p.x} ${p.y})`}>
            <motion.g
              className="hero-core__orb"
              style={fillBox}
              role="button"
              tabIndex={0}
              aria-label={`${m.name} — ${m.role}`}
              onClick={() => openMember(m.id)}
              onKeyDown={onKey}
              initial={{ x: (p.x - C.x) * 0.55, y: (p.y - C.y) * 0.55, opacity: 0, scale: 0.3 }}
              animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease }}
              whileHover={{ scale: 1.16 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.g
                style={fillBox}
                animate={reduce ? undefined : { scale: [1, 1.1, 1] }}
                transition={{ duration: 3.6, delay: i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <circle r="30" fill={color} fillOpacity="0.28" filter="url(#softGlow)" />
                <circle r="22" fill="#111B35" stroke={color} strokeWidth="2" />
                <text y="4.5" textAnchor="middle" fill="#E9ECEF" fontSize="11" fontWeight="700" fontFamily="Cairo, sans-serif">
                  {m.orbLabel}
                </text>
              </motion.g>
            </motion.g>
          </g>
        );
      })}

      {/* core */}
      <motion.g
        style={fillBox}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.7 }}
      >
        {!reduce && (
          <motion.circle
            cx="200" cy="200" r="46" fill="none" stroke="#22D3EE" strokeWidth="2" style={fillBox}
            animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <circle cx="200" cy="200" r="46" fill="#0E162A" stroke="#22D3EE" strokeWidth="2.5" />
        <circle cx="200" cy="200" r="36" fill="#22D3EE" fillOpacity="0.12" />
        <text x="200" y="197" textAnchor="middle" fill="#22D3EE" fontSize="15" fontWeight="800" fontFamily="Cairo, sans-serif">NuraFolio</text>
        <text x="200" y="216" textAnchor="middle" fill="#929BAF" fontSize="10" fontFamily="'Source Code Pro', monospace">5 → 1 CORE</text>
      </motion.g>
    </svg>
  );
}
