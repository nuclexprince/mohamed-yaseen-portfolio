import { motion } from 'framer-motion';

const items = [
  'IoT Engineering',
  '✦',
  'AI Systems',
  '✦',
  'Computer Vision',
  '✦',
  'Full-Stack Dev',
  '✦',
  'React & Python',
  '✦',
  'Digital Innovation',
  '✦',
  'Smart Systems',
  '✦',
];

export default function MarqueeStrip() {
  const repeated = [...items, ...items, ...items];

  return (
    <div
      className="relative py-5 overflow-hidden"
      style={{
        background: 'var(--red)',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: [0, -33.33 + '%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{ width: 'max-content' }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-display font-semibold text-sm uppercase tracking-widest text-white opacity-90"
            style={{ flexShrink: 0 }}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
