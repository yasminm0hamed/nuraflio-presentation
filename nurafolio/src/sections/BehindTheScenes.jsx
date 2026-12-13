import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../components/Icon';
import SectionHeading from '../components/SectionHeading';
import Reveal, { EASE } from '../components/Reveal';
import { BTS_DISCIPLINES } from '../data/content';

export default function BehindTheScenes() {
  const [activeId, setActiveId] = useState(BTS_DISCIPLINES[0].id);
  const tabRefs = useRef({});
  const current = BTS_DISCIPLINES.find((d) => d.id === activeId);

  const select = (id, { focus = false } = {}) => {
    setActiveId(id);
    const el = tabRefs.current[id];
    if (!el) return;
    if (focus) el.focus();
    // On small screens the tabs scroll horizontally: keep the active one visible.
    if (window.matchMedia('(max-width: 1023px)').matches) {
      el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
  };

  const onKeyDown = (e) => {
    const i = BTS_DISCIPLINES.findIndex((d) => d.id === activeId);
    // RTL: ArrowRight/ArrowUp = previous, ArrowLeft/ArrowDown = next
    const delta = { ArrowDown: 1, ArrowLeft: 1, ArrowUp: -1, ArrowRight: -1 }[e.key];
    if (!delta) return;
    e.preventDefault();
    select(BTS_DISCIPLINES[(i + delta + BTS_DISCIPLINES.length) % BTS_DISCIPLINES.length].id, { focus: true });
  };

  return (
    <section id="behind-the-scenes" className="section" aria-labelledby="bts-title">
      <div className="container">
        <SectionHeading index="03" eyebrow="BEHIND THE SCENES" id="bts-title" title="طب إيه اللي حصل ورا الكواليس؟">
          اختار أي تخصص عشان تشوف إزاي كل حتة في الفريق بتسلّم الحتة اللي بعدها عشان NuraFolio يشتغل بسلاسة.
        </SectionHeading>

        <div className="bts">
          <Reveal className="bts__tabs-wrap">
            <div className="bts__tabs" role="tablist" aria-label="تخصصات الفريق" aria-orientation="vertical" onKeyDown={onKeyDown}>
              {BTS_DISCIPLINES.map((d) => {
                const isActive = d.id === activeId;
                return (
                  <button
                    key={d.id}
                    ref={(el) => { tabRefs.current[d.id] = el; }}
                    id={`bts-tab-${d.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="bts-panel"
                    tabIndex={isActive ? 0 : -1}
                    className={`bts-tab ${isActive ? 'is-active' : ''}`}
                    onClick={() => select(d.id)}
                  >
                    {isActive && (
                      <motion.span layoutId="bts-active" className="bts-tab__bg" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
                    )}
                    <span className="bts-tab__icon"><Icon name={d.icon} size={20} /></span>
                    <span className="bts-tab__text">
                      <span className="t-title-md bts-tab__title">{d.title}</span>
                      <span className="t-body-sm bts-tab__sub">{`${d.arabic} • ${d.owner}`}</span>
                    </span>
                    <Icon name="chevron" size={20} className="bts-tab__chev" />
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="bts__panel-wrap" delay={0.1}>
            <div className="bts__panel" role="tabpanel" id="bts-panel" aria-labelledby={`bts-tab-${activeId}`} tabIndex={0}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  className="bts__content"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  <div className="bts__head">
                    <div className="bts__who">
                      <span className="icon-tile"><Icon name={current.icon} size={22} /></span>
                      <div>
                        <h3 className="t-title-lg">{current.title}</h3>
                        <p className="t-body-sm accent">{`بقيادة: ${current.owner}`}</p>
                      </div>
                    </div>
                    <span className="t-mono-sm live-badge"><span className="live-badge__dot" aria-hidden="true" />LIVE SYNC</span>
                  </div>

                  <p className="t-body-lg">{current.desc}</p>

                  <div className="bts__links">
                    <p className="t-label-lg muted">بيرتبط بمين في الفريق؟</p>
                    <ul className="bts__conns">
                      {current.connections.map((c, i) => (
                        <motion.li
                          key={c.target}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.12 + i * 0.08, duration: 0.4, ease: EASE }}
                        >
                          {c.targetId ? (
                            <button type="button" className="conn-card conn-card--link" onClick={() => select(c.targetId)}>
                              <span className="t-label-lg accent conn-card__title"><Icon name="link" size={16} />{c.target}</span>
                              <span className="t-body-sm muted">{c.note}</span>
                            </button>
                          ) : (
                            <div className="conn-card">
                              <span className="t-label-lg accent conn-card__title"><Icon name="link" size={16} />{c.target}</span>
                              <span className="t-body-sm muted">{c.note}</span>
                            </div>
                          )}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
