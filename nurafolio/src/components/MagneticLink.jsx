import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import useCanHover from '../hooks/useCanHover';

/** Anchor/button that gently follows the cursor (mouse pointers only). */
export default function MagneticLink({ children, strength = 0.28, className = '', as = 'a', ...props }) {
  const ref = useRef(null);
  const canHover = useCanHover();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 240, damping: 18, mass: 0.4 });
  const Tag = motion[as];

  const onMove = (e) => {
    if (!canHover || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...props}
    >
      {children}
    </Tag>
  );
}
