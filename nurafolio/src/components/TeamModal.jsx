import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';
import FallbackImage from './FallbackImage';
import useModalBehavior from '../hooks/useModalBehavior';
import { EASE } from './Reveal';

export default function TeamModal({ member, dir, onClose, onStep }) {
  const panelRef = useRef(null);
  useModalBehavior(true, onClose, panelRef);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={panelRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-member-name"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={member.id}
            className="modal__body"
            initial={{ opacity: 0, x: dir * -28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * 28 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            <header className="modal__head">
              <div className="modal__who">
                <FallbackImage className="modal__avatar" src={member.image} fallback={member.fallbackImage} alt={member.name} />
                <div>
                  <h3 id="modal-member-name" className="t-title-lg">{`${member.name} (${member.englishName})`}</h3>
                  <p className="t-body-sm accent">{member.role}</p>
                </div>
              </div>
              <button type="button" className="icon-btn" aria-label="إغلاق النافذة" onClick={onClose}>
                <Icon name="close" />
              </button>
            </header>

            <blockquote className="modal__quote t-body-md">{`“${member.tagline}”`}</blockquote>

            <div className="modal__block">
              <h4 className="t-label-lg accent">عمل إيه في NuraFolio؟</h4>
              <p className="t-body-md muted">{member.story}</p>
            </div>

            <div className="modal__block">
              <h4 className="t-label-lg">بيشتغل مع مين؟</h4>
              <p className="t-body-md muted">{member.synergy}</p>
            </div>

            <div className="modal__block">
              <h4 className="t-label-lg">الأدوات والمهارات</h4>
              <ul className="chips">
                {member.skills.map((s) => (
                  <li key={s} className="chip chip--skill">{s}</li>
                ))}
              </ul>
            </div>

            {member.socials?.length > 0 && (
              <div className="modal__block">
                <h4 className="t-label-lg">تواصل معاه</h4>
                <ul className="chips">
                  {member.socials.map((s) => (
                    <li key={s.href}>
                      <a className="chip chip--skill" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <footer className="modal__foot">
          <div className="modal__steps">
            <button type="button" className="icon-btn" aria-label="العضو السابق" onClick={() => onStep(-1)}>
              <Icon name="prev" />
            </button>
            <button type="button" className="icon-btn" aria-label="العضو التالي" onClick={() => onStep(1)}>
              <Icon name="next" />
            </button>
          </div>
          <button type="button" className="btn btn--primary" data-autofocus onClick={onClose}>
            تمام، عاش!
          </button>
        </footer>
      </motion.div>
    </motion.div>
  );
}
