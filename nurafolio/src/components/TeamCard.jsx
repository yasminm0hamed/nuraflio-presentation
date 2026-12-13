import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Icon from './Icon';
import FallbackImage from './FallbackImage';
import Reveal from './Reveal';
import useCanHover from '../hooks/useCanHover';
import useSpotlight from '../hooks/useSpotlight';

export default function TeamCard({ member, index, onOpen }) {
  const ref = useRef(null);
  const canHover = useCanHover();
  const spotlight = useSpotlight();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 20, mass: 0.5 });
  const sry = useSpring(ry, { stiffness: 180, damping: 20, mass: 0.5 });

  const onMove = (e) => {
    if (!canHover || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    rx.set(-y * 7);
    ry.set(x * 7);
    spotlight(e);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Reveal delay={(index % 3) * 0.09} className="team-grid__cell">
      <motion.article
        ref={ref}
        className="team-card"
        style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
        whileHover={canHover ? { y: -8 } : undefined}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="team-card__media">
          <FallbackImage
            src={member.image}
            fallback={member.fallbackImage}
            alt={`${member.name} — ${member.role}`}
            loading="lazy"
            className="team-card__img"
          />
          <div className="team-card__fade" />
          <span className="t-mono-sm team-card__role">{member.role}</span>
          <div className="team-card__peek" aria-hidden="true">
            <span className="t-label-sm accent">بيشتغل مع مين؟</span>
            <p className="t-body-sm">{member.synergy}</p>
          </div>
        </div>

        <div className="team-card__body">
          <div>
            <h3 className="t-title-lg">{member.name}</h3>
            <p className="t-mono-sm muted">{member.englishName}</p>
          </div>
          <p className="t-body-md accent team-card__tagline">{`“${member.tagline}”`}</p>
          <p className="t-body-sm muted">{member.description}</p>
          <ul className="chips" aria-label="المهارات">
            {member.skills.map((s) => (
              <li key={s} className="chip chip--skill">{s}</li>
            ))}
          </ul>
        </div>

        <div className="team-card__foot">
          <button type="button" className="btn btn--card" onClick={() => onOpen(member.id)} aria-label={`اعرف أكتر عن ${member.name}`}>
            <span className="t-label-lg">اعرف أكتر</span>
            <Icon name="left" size={18} className="btn__arrow" />
          </button>
        </div>
      </motion.article>
    </Reveal>
  );
}
