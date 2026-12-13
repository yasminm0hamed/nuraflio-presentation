import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { EASE } from '../components/Reveal';
import { JOURNEY_STEPS } from '../data/content';

function Step({ step, index }) {
  const ref = useRef(null);
  // lights up when the step crosses the middle of the viewport
  const reached = useInView(ref, { margin: '-45% 0px -45% 0px' });
  const side = index % 2 === 0 ? 'end' : 'start'; // card column on desktop
  const fromX = side === 'end' ? 44 : -44;

  return (
    <li ref={ref} className={`step step--${side} ${reached ? 'is-reached' : ''}`}>
      <span className="step__dot t-mono-sm" aria-hidden="true">{`0${index + 1}`}</span>
      <motion.div
        className="step__card"
        initial={{ opacity: 0, x: fromX }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <h3 className="t-title-lg">{step.title}</h3>
        <p className="t-body-md muted">{step.desc}</p>
      </motion.div>
    </li>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.55'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="journey" className="section section--alt" aria-labelledby="journey-title">
      <div className="container container--md">
        <SectionHeading index="04" eyebrow="THE JOURNEY" id="journey-title" align="center" title="من مجرد فكرة.. لحاجة تقدر تستخدمها!">
          خطوة بخطوة، من أول قعدة عصف ذهني لحد ما بقى عندنا منتج حقيقي.
        </SectionHeading>

        <div className="timeline" ref={ref}>
          <div className="timeline__rail" aria-hidden="true">
            <motion.div className="timeline__fill" style={{ scaleY: fill }} />
          </div>
          <ol className="timeline__list">
            {JOURNEY_STEPS.map((s, i) => (
              <Step key={s.title} step={s} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
