import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const skillCategories = [
  {
    name: 'Web Development',
    icon: '🌐',
    skills: [
      { name: 'HTML/CSS', level: 90 },
      { name: 'JavaScript', level: 82 },
      { name: 'React', level: 78 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    name: 'IoT Systems',
    icon: '📡',
    skills: [
      { name: 'Microprocessors', level: 80 },
      { name: 'Digital Systems', level: 75 },
      { name: 'Embedded C', level: 70 },
      { name: 'IoT Protocols', level: 72 },
    ],
  },
  {
    name: 'AI / Computer Vision',
    icon: '🤖',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'OpenCV', level: 76 },
      { name: 'ML Basics', level: 68 },
      { name: 'MediaPipe', level: 72 },
    ],
  },
  {
    name: 'Software Engineering',
    icon: '⚙️',
    skills: [
      { name: 'C++', level: 78 },
      { name: 'Java', level: 65 },
      { name: 'C', level: 75 },
      { name: 'DSA', level: 72 },
    ],
  },
  {
    name: 'UI/UX Design',
    icon: '🎨',
    skills: [
      { name: 'Figma', level: 70 },
      { name: 'Design Systems', level: 65 },
      { name: 'Prototyping', level: 68 },
      { name: 'Motion Design', level: 60 },
    ],
  },
  {
    name: 'Tools & Dev',
    icon: '🛠️',
    skills: [
      { name: 'Git/GitHub', level: 85 },
      { name: 'Flutter', level: 60 },
      { name: 'Firebase', level: 72 },
      { name: 'VS Code', level: 95 },
    ],
  },
];

const orbs = [
  { name: 'C++', size: 80, x: 15, y: 20, color: '#00599C' },
  { name: 'Python', size: 90, x: 30, y: 60, color: '#3776AB' },
  { name: 'React', size: 85, x: 60, y: 15, color: '#61DAFB' },
  { name: 'IoT', size: 75, x: 75, y: 50, color: '#e63946' },
  { name: 'AI', size: 70, x: 45, y: 40, color: '#FF6B35' },
  { name: 'JS', size: 80, x: 20, y: 75, color: '#F7DF1E' },
  { name: 'Git', size: 65, x: 80, y: 80, color: '#F05032' },
  { name: 'CSS', size: 72, x: 50, y: 75, color: '#1572B6' },
  { name: 'Java', size: 68, x: 85, y: 25, color: '#ED8B00' },
  { name: 'C', size: 60, x: 5, y: 50, color: '#A8B9CC' },
];

function SkillBar({ skill, delay }: { skill: { name: string; level: number }; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          {skill.name}
        </span>
        <span className="font-mono text-xs" style={{ color: 'var(--red)' }}>
          {skill.level}%
        </span>
      </div>
      <div
        className="relative h-1.5 rounded-full overflow-hidden"
        style={{ background: 'var(--surface-2)' }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: 'linear-gradient(90deg, var(--red), #ff6b6b)',
            boxShadow: '0 0 8px rgba(230,57,70,0.5)',
          }}
        />
      </div>
    </div>
  );
}

function SkillOrb({ orb }: { orb: typeof orbs[0] }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      className="absolute flex items-center justify-center rounded-full cursor-pointer"
      style={{
        width: orb.size,
        height: orb.size,
        left: `${orb.x}%`,
        top: `${orb.y}%`,
        transform: 'translate(-50%, -50%)',
        background: `radial-gradient(circle at 30% 30%, ${orb.color}22, ${orb.color}08)`,
        border: `1px solid ${orb.color}44`,
        animation: `float ${4 + Math.random() * 3}s ease-in-out infinite`,
        animationDelay: `${Math.random() * 2}s`,
      }}
      whileHover={{ scale: 1.2 }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
    >
      <span
        className="font-mono font-bold text-xs"
        style={{ color: hov ? orb.color : 'var(--text-muted)', transition: 'color 0.3s' }}
      >
        {orb.name}
      </span>
      {hov && (
        <div
          className="absolute inset-0 rounded-full"
          style={{
            boxShadow: `0 0 20px ${orb.color}66`,
            border: `1px solid ${orb.color}88`,
          }}
        />
      )}
    </motion.div>
  );
}

function CategoryCard({ cat, index }: { cat: typeof skillCategories[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: 'easeOut' }}
      className="glass rounded-lg p-6 flex flex-col gap-6"
      style={{ border: '1px solid var(--border)' }}
      whileHover={{ borderColor: 'rgba(230,57,70,0.3)' }}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{cat.icon}</span>
        <span className="font-display font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
          {cat.name}
        </span>
      </div>
      <div className="flex flex-col gap-4">
        {cat.skills.map((skill, si) => (
          <SkillBar key={skill.name} skill={skill} delay={0.1 + si * 0.1} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });

  return (
    <section
      id="skills"
      className="relative py-40 overflow-hidden"
      style={{ background: 'var(--bg-2)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 10% 80%, rgba(230,57,70,0.05) 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col gap-4 mb-24"
        >
          <span className="section-label">05 — Skills</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="font-display text-4xl lg:text-5xl font-bold"
              style={{ letterSpacing: '-0.02em' }}
            >
              Technical <span className="gradient-text">Arsenal</span>
            </h2>
            <p className="text-base max-w-sm" style={{ color: 'var(--text-secondary)' }}>
              A multi-disciplinary skill set spanning AI, IoT, and modern web development.
            </p>
          </div>
        </motion.div>

        {/* Orb visualization */}
        <div className="relative h-64 mb-24 hidden md:block" style={{ overflow: 'visible' }}>
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              overflow: 'hidden',
            }}
          >
            {/* Grid */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(rgba(230,57,70,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,70,0.03) 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
              }}
            />
            {orbs.map((orb) => (
              <SkillOrb key={orb.name} orb={orb} />
            ))}
            {/* Label */}
            <div
              className="absolute bottom-4 right-4 font-mono text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              skill_constellation.viz
            </div>
          </div>
        </div>

        {/* Skill bars grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <CategoryCard key={cat.name} cat={cat} index={i} />
          ))}
        </div>

        {/* All skills tags */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 flex flex-col gap-6"
        >
          <span className="section-label text-center">All Skills</span>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              'C++', 'Python', 'Flutter', 'JavaScript', 'HTML', 'CSS', 'Git', 'GitHub',
              'IoT', 'Computer Vision', 'DSA', 'Microprocessor', 'Digital Systems', 'C', 'Java',
              'React', 'Firebase', 'OpenCV', 'MediaPipe', 'MQTT', 'Tailwind', 'Figma',
            ].map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ scale: 1.05 }}
                className="font-mono text-xs px-4 py-2 rounded cursor-default"
                style={{
                  background: 'var(--surface)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border)',
                  transition: 'all 0.2s ease',
                }}
                onHoverStart={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-red)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--red)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 12px rgba(230,57,70,0.15)';
                }}
                onHoverEnd={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
