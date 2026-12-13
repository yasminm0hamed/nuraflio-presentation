import { motion } from 'framer-motion';
import Icon from '../components/Icon';
import MagneticLink from '../components/MagneticLink';
import Reveal from '../components/Reveal';
import { LINKS } from '../data/links';

export default function FinalCTA() {
  return (
    <section id="final-cta" className="section section--cta" aria-labelledby="cta-title">
      <div className="cosmic-grid" aria-hidden="true" />
      <motion.div className="aurora aurora--cta" aria-hidden="true" animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />
      <Reveal className="container container--sm cta">
        <span className="cta__logo" aria-hidden="true">
          <span className="cta__ring" />
          <span className="cta__ring cta__ring--2" />
          <Icon name="sparkles" size={30} />
        </span>
        <h2 id="cta-title" className="t-display-md">دي كانت حكايتنا.. ولسه اللي جاي أحلى!</h2>
        <p className="t-body-lg muted cta__text">
          إحنا مش بس بنقدم مشروع، إحنا بنقدم حاجة اشتغلنا عليها سوا، وكل واحد فينا ساب فيها بصمته.
        </p>
        <MagneticLink href={LINKS.project} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg">
          <span className="t-label-lg">شوف NuraFolio بنفسك</span>
          <Icon name="external" size={20} />
        </MagneticLink>
      </Reveal>
    </section>
  );
}
