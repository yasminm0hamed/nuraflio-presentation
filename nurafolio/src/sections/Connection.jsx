import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import Icon from '../components/Icon';
import FallbackImage from '../components/FallbackImage';
import SectionHeading from '../components/SectionHeading';
import Reveal, { EASE } from '../components/Reveal';
import { TEAM_MEMBERS, getMember } from '../data/team';
import { CONNECTION_DEFAULT } from '../data/content';
import { useTeamModal } from '../context/TeamModalContext';

// Node centres inside the 800×460 constellation (same coordinates as the design).
const NODES = {
  fatma: { x: 400, y: 68 },
  yasmin: { x: 650, y: 175 },
  habiba: { x: 560, y: 385 },
  akram: { x: 240, y: 385 },
  tarek: { x: 150, y: 175 },
};
const HUB = { x: 400, y: 230 };
const MESH = [['fatma', 'yasmin'], ['yasmin', 'habiba'], ['habiba', 'akram'], ['akram', 'tarek'], ['tarek', 'fatma']];
const W = 800;
const H = 460;

function Hub({ member, onOpen }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={member?.id ?? 'default'}
        className="hub__inner"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: EASE }}
      >
        <p className="t-title-md accent">{member ? member.name : CONNECTION_DEFAULT.title}</p>
        {member && <p className="t-mono-sm hub__role">{member.role}</p>}
        <p className="t-body-sm muted">{member ? member.synergy : CONNECTION_DEFAULT.text}</p>
        {member && (
          <button type="button" className="hub__more t-label-sm" onClick={() => onOpen(member.id)}>
            اعرف أكتر <Icon name="left" size={14} />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export default function Connection() {
  const [activeId, setActiveId] = useState(null);
  const [touched, setTouched] = useState(false);
  const stageRef = useRef(null);
  const inView = useInView(stageRef, { amount: 0.4 });
  const reduce = useReducedMotion();
  const { openMember } = useTeamModal();
  const member = activeId ? getMember(activeId) : null;

  // Gentle auto-tour until the visitor interacts, so the section feels alive.
  useEffect(() => {
    if (touched || reduce || !inView) return undefined;
    let i = 0;
    const tick = () => { setActiveId(TEAM_MEMBERS[i % TEAM_MEMBERS.length].id); i += 1; };
    tick();
    const t = window.setInterval(tick, 3800);
    return () => window.clearInterval(t);
  }, [touched, reduce, inView]);

  const activate = (id) => { setTouched(true); setActiveId(id); };

  return (
    <section id="connection" className="section section--alt section--clip" aria-labelledby="conn-title">
      <div className="container">
        <SectionHeading index="06" eyebrow="THE TEAM CONNECTION" id="conn-title" align="center" title="كل واحد فينا مختلف.. وده سر قوتنا!">
          قرب الماوس أو اضغط على أي فرد من الفريق وشوف إزاي شبكتنا متصلة ببعض.
        </SectionHeading>

        <Reveal className="constellation" y={36}>
          {/* Desktop / tablet constellation */}
          <div className="constellation__stage" ref={stageRef} style={{ aspectRatio: `${W} / ${H}` }}>
            <svg viewBox={`0 0 ${W} ${H}`} className="constellation__svg" aria-hidden="true">
              <defs>
                <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
              </defs>
              {MESH.map(([a, b]) => (
                <line key={`${a}-${b}`} x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y} stroke="#0C8CE9" strokeOpacity="0.2" strokeWidth="1.5" />
              ))}
              {TEAM_MEMBERS.map((m) => {
                const n = NODES[m.id];
                const on = activeId === m.id;
                return (
                  <g key={m.id}>
                    <motion.line
                      x1={n.x} y1={n.y} x2={HUB.x} y2={HUB.y} stroke="#22D3EE" strokeLinecap="round"
                      animate={{ strokeOpacity: on ? 0.95 : 0.22, strokeWidth: on ? 3 : 1.5 }}
                      transition={{ duration: 0.3 }}
                    />
                    {on && (
                      <>
                        <line x1={n.x} y1={n.y} x2={HUB.x} y2={HUB.y} stroke="#22D3EE" strokeWidth="6" strokeOpacity="0.35" filter="url(#lineGlow)" />
                        {!reduce && (
                          <motion.circle
                            key={`pulse-${m.id}`} cx={n.x} cy={n.y} r="5" fill="#E9ECEF"
                            animate={{ x: [0, HUB.x - n.x], y: [0, HUB.y - n.y], opacity: [0, 1, 0] }}
                            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                          />
                        )}
                      </>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="hub" style={{ left: '50%', top: `${(HUB.y / H) * 100}%` }} aria-live="polite">
              <Hub member={member} onOpen={openMember} />
            </div>

            {TEAM_MEMBERS.map((m) => {
              const n = NODES[m.id];
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`conn-node conn-node--${m.accent} ${activeId === m.id ? 'is-active' : ''}`}
                  style={{ left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%` }}
                  aria-pressed={activeId === m.id}
                  aria-label={`${m.name} — ${m.role}`}
                  onMouseEnter={() => activate(m.id)}
                  onFocus={() => activate(m.id)}
                  onClick={() => activate(m.id)}
                >
                  <FallbackImage src={m.image} fallback={m.fallbackImage} alt="" loading="lazy" className="conn-node__img" />
                  <span className="t-label-sm conn-node__name">{m.firstName}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile strip */}
          <div className="constellation__mobile">
            <div className="strip" role="group" aria-label="أعضاء الفريق">
              {TEAM_MEMBERS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`strip__btn conn-node--${m.accent} ${activeId === m.id ? 'is-active' : ''}`}
                  aria-pressed={activeId === m.id}
                  aria-label={`${m.name} — ${m.role}`}
                  onClick={() => activate(m.id)}
                >
                  <FallbackImage src={m.image} fallback={m.fallbackImage} alt="" loading="lazy" className="strip__img" />
                  <span className="t-label-sm">{m.firstName}</span>
                </button>
              ))}
            </div>
            <div className="hub hub--static" aria-live="polite">
              <Hub member={member} onOpen={openMember} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
