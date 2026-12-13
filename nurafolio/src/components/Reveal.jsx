import { motion } from 'framer-motion';

export const EASE = [0.16, 1, 0.3, 1];

/** Fade + slide into view once the element enters the viewport. */
export default function Reveal({ as = 'div', delay = 0, y = 28, x = 0, duration = 0.7, amount = 0.15, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount, margin: '0px 0px -6% 0px' }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
