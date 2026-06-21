import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const techIcons = [
  { icon: '⚡', label: 'IoT Systems', desc: 'Connected devices & embedded systems' },
  { icon: '🤖', label: 'AI & ML', desc: 'Intelligent automation & vision' },
  { icon: '🌐', label: 'Full-Stack', desc: 'End-to-end web applications' },
  { icon: '📡', label: 'Networking', desc: 'Protocols & communication layers' },
  { icon: '🔬', label: 'Research', desc: 'Cutting-edge tech exploration' },
  { icon: '🎨', label: 'UI/UX', desc: 'Immersive digital experiences' },
];

function FloatingShape({ size, x, y, delay, color }: { size: number; x: string; y: string; delay: number; color: string }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        background: color,
        filter: 'blur(60px)',
        animation: `floatSlow ${6 + delay}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        opacity: 0.3,
      }}
    />
  );
}

function MorphShape({ x, y, delay }: { x: string; y: string; delay: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y, width: 200, height: 200 }}
      animate={{
        borderRadius: [
          '60% 40% 30% 70% / 60% 30% 70% 40%',
          '30% 60% 70% 40% / 50% 60% 30% 60%',
          '60% 40% 30% 70% / 60% 30% 70% 40%',
        ],
        rotate: [0, 180, 360],
      }}
      transition={{ duration: 8 + delay, repeat: Infinity, ease: 'linear', delay }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          background: 'rgba(230,57,70,0.04)',
          border: '1px solid rgba(230,57,70,0.08)',
          borderRadius: 'inherit',
        }}
      />
    </motion.div>
  );
}

function AnimatedItem({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-40 overflow-hidden"
      style={{ background: 'var(--bg-2)' }}
    >
      {/* Giant background text */}
      <div
        className="absolute bottom-20 left-1/2 -translate-x-1/2 pointer-events-none select-none"
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 'clamp(6rem, 16vw, 16rem)',
          fontWeight: 800,
          letterSpacing: '-0.04em',
          color: 'transparent',
          WebkitTextStroke: '1px rgba(255,255,255,0.03)',
          whiteSpace: 'nowrap',
        }}
      >
        BUILDER
      </div>

      <FloatingShape size={400} x="-10%" y="20%" delay={0} color="rgba(230,57,70,0.06)" />
      <FloatingShape size={300} x="70%" y="50%" delay={2} color="rgba(100,20,30,0.08)" />
      <MorphShape x="10%" y="10%" delay={0} />
      <MorphShape x="75%" y="60%" delay={3} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          {/* LEFT — Story */}
          <div className="flex flex-col gap-10">
            <AnimatedItem delay={0.1}>
              <div className="flex flex-col gap-4">
                <span className="section-label">01 — About</span>
                <h2
                  className="font-display text-4xl lg:text-5xl font-bold leading-tight"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  Crafting the <span className="gradient-text">Future</span>
                  <br />
                  One System at a Time
                </h2>
              </div>
            </AnimatedItem>

            <AnimatedItem delay={0.2}>
              <div className="flex flex-col gap-6">
                <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  I'm <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Mohamed Yaseen</span>, a Computer Science student specializing in IoT at B.S. Abdur Rahman Crescent Institute. My journey is defined by a relentless pursuit of building systems that{' '}
                  <span style={{ color: 'var(--red)' }}>think, connect, and create</span>.
                </p>
                <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  From crafting AI-powered computer vision solutions to designing responsive full-stack applications and deploying connected IoT ecosystems — I exist at the intersection of hardware intelligence and software artistry.
                </p>
                <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Every project I build is a statement: technology should not just{' '}
                  <em style={{ color: 'var(--text-primary)' }}>function</em>, it should{' '}
                  <em style={{ color: 'var(--red)' }}>inspire</em>.
                </p>
              </div>
            </AnimatedItem>

            <AnimatedItem delay={0.3}>
              <div className="glass-red rounded-lg p-6 flex gap-5 items-start">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: 'rgba(230,57,70,0.15)', border: '1px solid var(--border-red)' }}
                >
                  🎓
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-display font-semibold" style={{ color: 'var(--text-primary)' }}>
                    B.Tech CSE (IoT)
                  </span>
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    B.S. Abdur Rahman Crescent Institute of Science and Technology
                  </span>
                  <span className="font-mono text-xs mt-1" style={{ color: 'var(--red)' }}>
                    2024 → 2028
                  </span>
                </div>
              </div>
            </AnimatedItem>
          </div>

          {/* RIGHT — Tech domains */}
          <div className="grid grid-cols-2 gap-4">
            {techIcons.map((item, i) => (
              <AnimatedItem key={item.label} delay={0.1 + i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass rounded-lg p-5 flex flex-col gap-3 cursor-default h-full"
                  style={{ border: '1px solid var(--border)', transition: 'border-color 0.3s ease' }}
                  onHoverStart={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(230,57,70,0.4)';
                  }}
                  onHoverEnd={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                  }}
                  data-cursor="hover"
                >
                  <div className="text-3xl" style={{ filter: 'drop-shadow(0 0 8px rgba(230,57,70,0.3))' }}>
                    {item.icon}
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-display font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {item.label}
                    </span>
                    <span className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {item.desc}
                    </span>
                  </div>
                </motion.div>
              </AnimatedItem>
            ))}
          </div>
        </div>

        {/* Bottom metrics */}
        <div className="mt-32">
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-px"
            style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}
          >
            {[
              { value: 'B.Tech', sub: 'CSE (IoT)', label: 'Degree Program' },
              { value: '10+', sub: 'Projects', label: 'Built & Deployed' },
              { value: '5+', sub: 'Languages', label: 'Programming' },
              { value: '∞', sub: 'Learning', label: 'Always Growing' },
            ].map((m, i) => (
              <AnimatedItem key={m.label} delay={0.1 + i * 0.1}>
                <div className="glass flex flex-col gap-2 p-8 items-center text-center">
                  <span className="font-display text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {m.value}
                  </span>
                  <span className="text-sm font-medium" style={{ color: 'var(--red)' }}>
                    {m.sub}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
                    {m.label}
                  </span>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
