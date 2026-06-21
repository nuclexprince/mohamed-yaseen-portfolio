import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const tools = [
  { name: 'VS Code', icon: '💻', desc: 'Primary IDE', color: '#007ACC' },
  { name: 'Git', icon: '🌿', desc: 'Version Control', color: '#F05032' },
  { name: 'GitHub', icon: '🐙', desc: 'Code Hosting', color: '#6e40c9' },
  { name: 'Figma', icon: '🎨', desc: 'Design & Proto', color: '#F24E1E' },
  { name: 'Postman', icon: '📮', desc: 'API Testing', color: '#FF6C37' },
  { name: 'Firebase', icon: '🔥', desc: 'Backend BaaS', color: '#FFCA28' },
  { name: 'Docker', icon: '🐳', desc: 'Containerization', color: '#2496ED' },
  { name: 'Linux', icon: '🐧', desc: 'OS', color: '#FCC624' },
  { name: 'Chrome DevTools', icon: '🔍', desc: 'Debugging', color: '#4285F4' },
  { name: 'Notion', icon: '📝', desc: 'Documentation', color: '#ffffff' },
  { name: 'Vercel', icon: '▲', desc: 'Deployment', color: '#ffffff' },
  { name: 'VirtualBox', icon: '📦', desc: 'VM Manager', color: '#183A61' },
  { name: 'Arduino IDE', icon: '🤖', desc: 'MCU Dev', color: '#00979D' },
  { name: 'Thonny', icon: '🐍', desc: 'MicroPython', color: '#3776AB' },
  { name: 'PlatformIO', icon: '⚡', desc: 'IoT Dev', color: '#F5822A' },
  { name: 'OpenCV', icon: '👁️', desc: 'Vision Library', color: '#5C3EE8' },
  { name: 'Jupyter', icon: '📓', desc: 'Notebook IDE', color: '#F37626' },
  { name: 'Terminal', icon: '⌨️', desc: 'CLI', color: '#4CAF50' },
  { name: 'Canva', icon: '✏️', desc: 'Graphics', color: '#00C4CC' },
  { name: 'Draw.io', icon: '📐', desc: 'Diagrams', color: '#FF8000' },
  { name: 'Trello', icon: '📋', desc: 'Project Mgmt', color: '#0052CC' },
  { name: 'Stack Overflow', icon: '❓', desc: 'Q&A', color: '#F48024' },
  { name: 'MDN Docs', icon: '📚', desc: 'Web Reference', color: '#83D0F2' },
  { name: 'Netlify', icon: '🚀', desc: 'Hosting', color: '#00C7B7' },
  { name: 'Raspberry Pi OS', icon: '🫐', desc: 'SBC OS', color: '#C51A4A' },
];

function ToolCard({ tool, index, hovered, onHover }: {
  tool: typeof tools[0];
  index: number;
  hovered: boolean;
  onHover: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: (index % 7) * 0.05, ease: 'easeOut' }}
      className="flex flex-col items-center gap-2 p-4 rounded-lg cursor-default"
      style={{
        background: hovered ? `${tool.color}11` : 'var(--surface)',
        border: `1px solid ${hovered ? tool.color + '44' : 'var(--border)'}`,
        transform: hovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
        transition: 'all 0.3s ease',
        boxShadow: hovered ? `0 10px 30px rgba(0,0,0,0.3), 0 0 20px ${tool.color}22` : 'none',
      }}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      data-cursor="hover"
    >
      <span
        className="text-2xl"
        style={{
          filter: hovered ? `drop-shadow(0 0 8px ${tool.color})` : 'none',
          transition: 'filter 0.3s ease',
        }}
      >
        {tool.icon}
      </span>
      <div className="flex flex-col items-center gap-0.5">
        <span
          className="font-display font-semibold text-center leading-tight"
          style={{
            color: hovered ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontSize: '0.65rem',
          }}
        >
          {tool.name}
        </span>
        <span
          className="font-mono text-center"
          style={{ color: 'var(--text-muted)', fontSize: '0.55rem' }}
        >
          {tool.desc}
        </span>
      </div>
    </motion.div>
  );
}

export default function Tools() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      className="relative py-40 overflow-hidden"
      style={{ background: 'var(--bg-3)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 90% 10%, rgba(230,57,70,0.05) 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col gap-4 mb-20"
        >
          <span className="section-label">07 — Toolkit</span>
          <h2
            className="font-display text-4xl lg:text-5xl font-bold"
            style={{ letterSpacing: '-0.02em' }}
          >
            Tools I <span className="gradient-text">Master</span>
          </h2>
          <p className="text-base max-w-md" style={{ color: 'var(--text-secondary)' }}>
            Every craftsman has a toolkit. These are the instruments that power my workflow.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
          {tools.map((tool, i) => (
            <ToolCard
              key={tool.name}
              tool={tool}
              index={i}
              hovered={hoveredIdx === i}
              onHover={setHoveredIdx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
