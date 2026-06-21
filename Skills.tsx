
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-0.5 z-[99997] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, var(--red), #ff6b6b)',
        boxShadow: '0 0 8px var(--red)',
      }}
    />
  );
}
