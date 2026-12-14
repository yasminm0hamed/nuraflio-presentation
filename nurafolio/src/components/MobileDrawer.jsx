import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';
import useModalBehavior from '../hooks/useModalBehavior';
import { NAV_LINKS } from '../data/content';
import { scrollToSection } from '../utils/scroll';
import { EASE } from './Reveal';

export default function MobileDrawer({ open, onClose, active }) {
  const ref = useRef(null);
  useModalBehavior(open, onClose, ref);

  const go = (id) => (e) => {
    e.preventDefault();
    onClose();
    // wait a tick so the scroll lock is released before scrolling
    window.setTimeout(() => scrollToSection(id), 80);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.aside
            ref={ref}
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <header className="drawer__head">
              <h2 id="drawer-title" className="t-title-lg">NuraFolio</h2>
              <button type="button" className="icon-btn" aria-label="إغلاق القائمة" data-autofocus onClick={onClose}>
                <Icon name="close" />
              </button>
            </header>
            <nav className="drawer__nav" aria-label="قائمة الموبايل">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  className={`drawer__link t-title-md ${active === l.id ? 'is-active' : ''}`}
                  onClick={go(l.id)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.05, duration: 0.4, ease: EASE }}
                >
                  {l.drawerLabel}
                </motion.a>
              ))}
              <motion.a
                href="http://localhost:5173/"
                className="btn btn--primary drawer__cta"
                onClick={go('final-cta')}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.4, ease: EASE }}
              >
                شوف NuraFolio بنفسك
              </motion.a>
            </nav>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
