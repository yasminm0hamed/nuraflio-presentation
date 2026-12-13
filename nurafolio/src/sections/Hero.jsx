import { Fragment, useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import Icon from '../components/Icon';
import MagneticLink from '../components/MagneticLink';
import ParticleField from '../components/ParticleField';
import HeroCore from '../components/HeroCore';
import { HERO_STATS } from '../data/content';
import { goTo } from '../utils/scroll';

const EASE = [0.16, 1, 0.3, 1];
const HEADLINE = 'ورا كل فكرة عظيمة، في ناس قررت إنها متفضلش مجرد فكرة!';

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return undefined;
    const controls = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setVal(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, to]);
  return <bdi ref={ref} dir="ltr">{val}{suffix}</bdi>;
}

export default function Hero() {
  const words = HEADLINE.split(' ');
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="cosmic-grid" />
        <motion.div className="aurora aurora--a" animate={{ x: [0, 70, -30, 0], y: [0, -40, 30, 0], scale: [1, 1.18, 0.96, 1] }} transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className="aurora aurora--b" animate={{ x: [0, -60, 40, 0], y: [0, 50, -20, 0], scale: [1, 0.92, 1.15, 1] }} transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }} />
        <ParticleField />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.div
            className="chip chip--icon"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          >
            <Icon name="rocket" size={16} />
            <span className="t-label-sm">مشروع تخرج بس بعقلية Startup</span>
          </motion.div>

          <h1 id="hero-title" className="t-display-lg hero__title" aria-label={HEADLINE}>
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="word-mask" aria-hidden="true">
                  <motion.span
                    className="word"
                    initial={{ y: '115%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.85, delay: 0.25 + i * 0.07, ease: EASE }}
                  >
                    {w}
                  </motion.span>
                </span>{' '}
              </Fragment>
            ))}
          </h1>

          <motion.p
            className="t-body-lg muted hero__lead"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.95, ease: EASE }}
          >
            خمسة عقول، مهارات مختلفة، وهدف واحد... إننا نبني <strong className="accent">NuraFolio</strong>.
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1, ease: EASE }}
          >
            <MagneticLink href="#team" className="btn btn--primary" onClick={goTo('team')}>
              <span className="t-label-lg">يلا نعرف مين ورا الحكاية؟</span>
              <Icon name="down" size={18} />
            </MagneticLink>
            <MagneticLink href="#product" className="btn btn--secondary" strength={0.2} onClick={goTo('product')}>
              <Icon name="bolt" size={18} className="accent" />
              <span className="t-label-lg">إيه هو NuraFolio؟</span>
            </MagneticLink>
          </motion.div>

          <motion.dl
            className="stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.25, ease: EASE }}
          >
            {HERO_STATS.map((s) => (
              <div key={s.label} className="stats__item">
                <dt className="t-body-sm muted">{s.label}</dt>
                <dd className={`t-headline-md stats__value stats__value--${s.tone}`}>
                  {s.text ?? <CountUp to={s.value} suffix={s.suffix} />}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
        >
          <motion.div
            className="hero__card"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <HeroCore />
          </motion.div>
          <motion.span className="float-chip float-chip--a" aria-hidden="true" animate={{ y: [0, -12, 0], rotate: [-4, 4, -4] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            <Icon name="sparkles" size={18} />
          </motion.span>
          <motion.span className="float-chip float-chip--b" aria-hidden="true" animate={{ y: [0, 10, 0], rotate: [3, -3, 3] }} transition={{ duration: 7.5, delay: 1, repeat: Infinity, ease: 'easeInOut' }}>
            <Icon name="code" size={18} />
          </motion.span>
          <motion.span className="float-chip float-chip--c" aria-hidden="true" animate={{ y: [0, -9, 0], rotate: [-3, 3, -3] }} transition={{ duration: 6.8, delay: 2, repeat: Infinity, ease: 'easeInOut' }}>
            <Icon name="design" size={18} />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
