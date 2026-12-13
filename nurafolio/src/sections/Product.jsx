import { motion } from 'framer-motion';
import Icon from '../components/Icon';
import FallbackImage from '../components/FallbackImage';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import useSpotlight from '../hooks/useSpotlight';
import { PRODUCT_FEATURES } from '../data/content';
import { PRODUCT_SHOT } from '../data/team';

function FeatureCard({ feature, index }) {
  const spotlight = useSpotlight();
  return (
    <Reveal delay={(index % 3) * 0.08} className="feature-cell">
      <motion.article className="feature-card" onPointerMove={spotlight} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
        <span className="icon-tile"><Icon name={feature.icon} size={22} /></span>
        <div>
          <h3 className="t-title-md">{feature.arTitle}</h3>
          <p className="t-mono-sm accent feature-card__en">{feature.title}</p>
        </div>
        <p className="t-body-sm muted">{feature.desc}</p>
      </motion.article>
    </Reveal>
  );
}

export default function Product() {
  return (
    <section id="product" className="section" aria-labelledby="product-title">
      <div className="container">
        <SectionHeading index="05" eyebrow="OUR PRODUCT" id="product-title" align="center" title="طب كل التعب ده كان عشان إيه؟">
          عشان نطلع <strong className="accent">NuraFolio</strong> — منصتك الذكية اللي بتحول خبراتك ومشاريعك لـ Portfolio احترافي في دقايق.
        </SectionHeading>

        <Reveal className="showcase" y={40} duration={0.9}>
          <div className="showcase__bar">
            <div className="showcase__dots" aria-hidden="true"><i /><i /><i /></div>
            <span className="t-mono-sm muted showcase__url" dir="ltr">app.nurafolio.ai/studio</span>
            <Icon name="verified" size={20} className="accent" />
          </div>
          <div className="showcase__screen">
            <FallbackImage src={PRODUCT_SHOT.src} fallback={PRODUCT_SHOT.fallback} alt={PRODUCT_SHOT.alt} loading="lazy" className="showcase__img" />
            <motion.span
              className="showcase__sweep"
              aria-hidden="true"
              initial={{ x: '-120%' }}
              animate={{ x: '320%' }}
              transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 4.5, ease: 'easeInOut' }}
            />
          </div>
        </Reveal>

        <div className="features">
          {PRODUCT_FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
