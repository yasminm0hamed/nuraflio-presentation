import { useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import Icon from './Icon';
import MobileDrawer from './MobileDrawer';
import useActiveSection from '../hooks/useActiveSection';
import { NAV_LINKS, SECTION_IDS } from '../data/content';
import { goTo } from '../utils/scroll';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 12));

  return (
    <>
      <motion.header
        className={`header ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container header__inner">
          <a href="#hero" className="brand" onClick={goTo('hero')} aria-label="NuraFolio — الصفحة الرئيسية">
            <span className="brand__mark"><Icon name="sparkles" size={20} /></span>
            <span className="brand__text">
              <span className="t-title-md brand__name">NuraFolio</span>
              <span className="t-mono-sm brand__tag">The Minds Behind The Magic</span>
            </span>
          </a>

          <nav className="nav" aria-label="التنقل الرئيسي">
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`nav__link t-label-lg ${active === l.id ? 'is-active' : ''}`}
                aria-current={active === l.id ? 'true' : undefined}
                onClick={goTo(l.id)}
              >
                {active === l.id && <motion.span layoutId="nav-pill" className="nav__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="nav__label">{l.label}</span>
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a href="#final-cta" className="btn btn--outline btn--sm header__cta" onClick={goTo('final-cta')}>
              <span>جرب NuraFolio</span>
              <Icon name="left" size={16} />
            </a>
            <button type="button" className="icon-btn header__menu" aria-label="فتح القائمة" aria-expanded={drawerOpen} aria-haspopup="dialog" onClick={() => setDrawerOpen(true)}>
              <Icon name="menu" />
            </button>
          </div>
        </div>
        <motion.div className="header__progress" style={{ scaleX: progress }} aria-hidden="true" />
      </motion.header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} active={active} />
    </>
  );
}
