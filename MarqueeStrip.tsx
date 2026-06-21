import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const milestones = [
  {
    year: '2024',
    title: 'The Beginning',
    subtitle: 'Entry into CSE (IoT)',
    description:
      'Embarked on a transformative journey at B.S. Abdur Rahman Crescent Institute. Discovered passions for IoT architecture, C++ systems programming, and the fundamentals of computer science. Built the mindset of a builder.',
    tags: ['C++', 'IoT Basics', 'Python', 'Digital Systems'],
    icon: '🚀',
    color: '#e63946',
  },
  {
    year: '2025',
    title: 'The Builder Phase',
    subtitle: 'Project Development & Web Growth',
    description:
      'Dived deep into full-stack web development and computer vision. Built Spider-Man Attendance System, Air Writing System using CV, and multiple interactive web platforms. Started defining a unique engineering style.',
    tags: ['React', 'Computer Vision', 'JavaScript', 'Firebase'],
    icon: '⚒️',
    color: '#c1121f',
  },
  {
    year: '2026',
    title: 'Advanced Systems',
    subtitle: 'Real-World Applications',
    description:
      'Shifted focus to production-grade systems and advanced IoT deployments. Developed Signal-Ø AI ranking system and BloodBridge platform. Began exploring AI/ML integrations and microcontroller ecosystems.',
    tags: ['AI/ML', 'Microprocessors', 'Flutter', 'Advanced IoT'],
    icon: '⚙️',
    color: '#e63946',
  },
  {
    year: '2027',
    title: 'Industry Exposure',
    subtitle: 'Internship & Professional Growth',
    description:
      'Entering the professional world with internship experiences. Applying academic knowledge to real industry problems. Collaborating with teams, contributing to open source, and refining engineering practices.',
    tags: ['Industry', 'Collaboration', 'Open Source', 'Leadership'],
    icon: '🏢',
    color: '#c1121f',
  },
  {
    year: '2028',
    title: 'Launch Ready',
    subtitle: 'Graduation & Career Placement',
    description:
      'Graduating with a comprehensive portfolio of intelligent systems, web platforms, and IoT solutions. Career-ready to join top-tier companies or launch a startup. The end of one chapter, the beginning of the mission.',
    tags: ['Graduate', 'Career', 'Full Stack', 'IoT Engineer'],
    icon: '🎯',
    color: '#e63946',
  },
];

function TimelineNode({ item, index, isLast }: { item: typeof milestones[0]; index: number; isLast: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [hovered, setHovered] = useState(false);
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex items-center justify-center">
      {/* Desktop: alternating layout */}
      <div className="hidden md:grid grid-cols-[1fr_auto_1fr] gap-8 w-full items-center">
        {/* Left content */}
        <div className={`${isLeft ? 'block' : 'invisible'}`}>
          {isLeft && (
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              className="text-right"
            >
              <ContentCard item={item} hovered={hovered} setHovered={setHovered} align="right" />
            </motion.div>
          )}
        </div>

        {/* Center node */}
        <div className="flex flex-col items-center relative">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative z-10"
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-xl cursor-pointer transition-all duration-300"
              style={{
                background: hovered
                  ? `radial-gradient(circle, rgba(230,57,70,0.3), rgba(230,57,70,0.1))`
                  : 'var(--surface-2)',
                border: `2px solid ${hovered ? item.color : 'var(--border-red)'}`,
                boxShadow: hovered ? `0 0 30px rgba(230,57,70,0.5)` : `0 0 10px rgba(230,57,70,0.2)`,
              }}
            >
              {item.icon}
            </div>
            {/* Year badge */}
            <div
              className="absolute -top-8 left-1/2 -translate-x-1/2 font-mono font-bold text-sm whitespace-nowrap"
              style={{ color: 'var(--red)' }}
            >
              {item.year}
            </div>
          </motion.div>

          {/* Line segment */}
          {!isLast && (
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-px mt-2"
              style={{
                height: 80,
                background: 'linear-gradient(180deg, var(--red), rgba(230,57,70,0.2))',
                transformOrigin: 'top',
              }}
            />
          )}
        </div>

        {/* Right content */}
        <div className={`${!isLeft ? 'block' : 'invisible'}`}>
          {!isLeft && (
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            >
              <ContentCard item={item} hovered={hovered} setHovered={setHovered} align="left" />
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile: single column */}
      <div className="md:hidden flex gap-6 w-full">
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
            style={{ background: 'var(--surface-2)', border: '1.5px solid var(--border-red)' }}
          >
            {item.icon}
          </motion.div>
          {!isLast && (
            <div
              className="w-px flex-1 mt-2"
              style={{ background: 'linear-gradient(180deg, var(--red), rgba(230,57,70,0.1))', minHeight: 40 }}
            />
          )}
        </div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex-1 pb-12"
        >
          <ContentCard item={item} hovered={false} setHovered={() => {}} align="left" />
        </motion.div>
      </div>
    </div>
  );
}

function ContentCard({
  item,
  hovered,
  setHovered,
  align,
}: {
  item: typeof milestones[0];
  hovered: boolean;
  setHovered: (v: boolean) => void;
  align: 'left' | 'right';
}) {
  return (
    <div
      className={`glass rounded-lg p-6 flex flex-col gap-3 transition-all duration-300 cursor-default ${
        align === 'right' ? 'items-end text-right' : 'items-start text-left'
      }`}
      style={{
        border: `1px solid ${hovered ? 'var(--border-red)' : 'var(--border)'}`,
        boxShadow: hovered ? '0 10px 40px rgba(0,0,0,0.3), 0 0 20px rgba(230,57,70,0.1)' : 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex flex-col gap-1">
        <span className="font-mono text-xs" style={{ color: 'var(--red)' }}>
          {item.year}
        </span>
        <span className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
          {item.title}
        </span>
        <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          {item.subtitle}
        </span>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)', maxWidth: 300 }}>
        {item.description}
      </p>
      <div className={`flex flex-wrap gap-2 ${align === 'right' ? 'justify-end' : ''}`}>
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-xs px-2 py-1 rounded"
            style={{ background: 'rgba(230,57,70,0.1)', color: 'var(--red)', border: '1px solid rgba(230,57,70,0.2)' }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Journey() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });

  return (
    <section
      id="journey"
      className="relative py-40 overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 0%, rgba(230,57,70,0.05) 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-32 flex flex-col gap-4"
        >
          <span className="section-label">02 — Journey</span>
          <h2
            className="font-display text-4xl lg:text-5xl font-bold"
            style={{ letterSpacing: '-0.02em' }}
          >
            The <span className="gradient-text">Roadmap</span>
          </h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
            A cinematic scroll through the milestones that define my engineering evolution — from first principles to full-stack mastery.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative flex flex-col gap-8 md:gap-0">
          {/* Top cap line */}
          <div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 w-px"
            style={{ top: 0, height: 40, background: 'linear-gradient(180deg, transparent, var(--red))' }}
          />

          {milestones.map((item, i) => (
            <TimelineNode key={item.year} item={item} index={i} isLast={i === milestones.length - 1} />
          ))}

          {/* Bottom cap */}
          <div className="hidden md:flex justify-center mt-4">
            <div
              className="font-mono text-xs px-4 py-2 rounded-full"
              style={{ background: 'rgba(230,57,70,0.1)', color: 'var(--red)', border: '1px solid var(--border-red)' }}
            >
              2028 → Beyond
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
