import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const projects = [
  {
    id: 1,
    name: 'Signal-Ø',
    tagline: 'AI-powered ranking & mystery resolution system',
    description:
      'A sophisticated AI-driven ranking engine that processes complex signal data to rank, classify, and resolve ambiguous system states. Leverages machine learning classification with custom scoring algorithms.',
    tech: ['Python', 'AI/ML', 'Signal Processing', 'React'],
    category: 'AI',
    icon: '📡',
    color: '#e63946',
    status: 'Live',
    github: 'https://github.com/',
    demo: '#',
  },
  {
    id: 2,
    name: 'Air Writing System',
    tagline: 'Computer vision-based mid-air handwriting recognition',
    description:
      'Real-time hand tracking + gesture recognition that converts air gestures into text. Uses OpenCV and MediaPipe for precision finger-tip tracking, enabling touchless writing interfaces.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
    category: 'CV',
    icon: '✍️',
    color: '#c1121f',
    status: 'Live',
    github: 'https://github.com/',
    demo: '#',
  },
  {
    id: 3,
    name: 'Spider-Man AMS',
    tagline: 'Themed attendance management system',
    description:
      'A fully interactive Spider-Man themed attendance management platform with biometric simulation, real-time dashboards, and Marvel-aesthetic UI. Because why settle for boring admin panels?',
    tech: ['React', 'Firebase', 'JavaScript', 'CSS'],
    category: 'Web',
    icon: '🕷️',
    color: '#e63946',
    status: 'Live',
    github: 'https://github.com/',
    demo: '#',
  },
  {
    id: 4,
    name: 'Ferrari F1 Interactive',
    tagline: 'Immersive F1 team interactive experience',
    description:
      'A cinematic, highly interactive web experience dedicated to the Ferrari F1 team. Features 3D car reveals, race stats visualization, team history timeline, and immersive scroll storytelling.',
    tech: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    category: 'Web',
    icon: '🏎️',
    color: '#c1121f',
    status: 'Live',
    github: 'https://github.com/',
    demo: '#',
  },
  {
    id: 5,
    name: 'BloodBridge',
    tagline: 'Life-saving blood donation platform',
    description:
      'A real-time blood donation & request platform connecting donors with hospitals and patients. Features location-based matching, emergency alerts, donor tracking, and health record management.',
    tech: ['React', 'Firebase', 'Maps API', 'Node.js'],
    category: 'Web',
    icon: '🩸',
    color: '#e63946',
    status: 'Live',
    github: 'https://github.com/',
    demo: '#',
  },
  {
    id: 6,
    name: 'Smart Timetable',
    tagline: 'AI-assisted student schedule optimizer',
    description:
      'An intelligent timetable generator for academic institutions that uses constraint-based scheduling algorithms to auto-generate conflict-free timetables for students and faculty.',
    tech: ['Python', 'React', 'Algorithm', 'SQLite'],
    category: 'AI',
    icon: '📅',
    color: '#c1121f',
    status: 'Live',
    github: 'https://github.com/',
    demo: '#',
  },
  {
    id: 7,
    name: 'This Portfolio',
    tagline: 'Cinematic developer identity system',
    description:
      'The very website you\'re experiencing — a world-class cinematic portfolio with scroll-driven storytelling, cursor-reactive animations, 3D avatar, and Awwwards-level motion design.',
    tech: ['React', 'Framer Motion', 'GSAP', 'Tailwind'],
    category: 'Web',
    icon: '🎬',
    color: '#e63946',
    status: 'You\'re here',
    github: 'https://github.com/',
    demo: '#',
  },
  {
    id: 8,
    name: 'NeuralEdge IoT',
    tagline: 'Smart home neural control system [Coming Soon]',
    description:
      'An advanced IoT ecosystem with AI-driven home automation. Features voice-controlled device management, predictive energy optimization, and a neural network-based behavioral learning engine.',
    tech: ['Python', 'MQTT', 'TensorFlow Lite', 'Raspberry Pi'],
    category: 'IoT',
    icon: '🧠',
    color: '#c1121f',
    status: 'In Progress',
    github: 'https://github.com/',
    demo: '#',
  },
  {
    id: 9,
    name: 'VisionGuard',
    tagline: 'Real-time CV security surveillance [Upcoming]',
    description:
      'An intelligent surveillance system using computer vision for face detection, anomaly identification, and real-time alerts. Designed for edge deployment on IoT-grade hardware.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'Edge AI'],
    category: 'CV',
    icon: '👁️',
    color: '#e63946',
    status: 'Planned',
    github: 'https://github.com/',
    demo: '#',
  },
  {
    id: 10,
    name: 'FlowState DSA',
    tagline: 'Visual data structures & algorithms platform [Upcoming]',
    description:
      'An interactive visual platform for learning DSA concepts with real-time algorithm visualization, complexity analysis, and gamified problem-solving paths. Learning reimagined.',
    tech: ['React', 'D3.js', 'TypeScript', 'Canvas API'],
    category: 'Web',
    icon: '🔷',
    color: '#c1121f',
    status: 'Planned',
    github: 'https://github.com/',
    demo: '#',
  },
];

const categories = ['All', 'Web', 'AI', 'CV', 'IoT'];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTiltX(-dy * 6);
    setTiltY(dx * 6);
  };

  const handleMouseLeave = () => {
    setTiltX(0);
    setTiltY(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: 'easeOut' }}
      style={{ perspective: 1000 }}
    >
      <div
        className="project-card h-full flex flex-col"
        style={{
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transformStyle: 'preserve-3d',
          transition: isHovered ? 'transform 0.15s ease' : 'transform 0.4s ease',
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        data-cursor="hover"
      >
        {/* Top bar */}
        <div
          className="h-1 w-full"
          style={{
            background: `linear-gradient(90deg, ${project.color}, transparent)`,
            opacity: isHovered ? 1 : 0.5,
            transition: 'opacity 0.3s ease',
          }}
        />

        <div className="relative z-10 p-6 flex flex-col gap-5 flex-1">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                style={{
                  background: 'rgba(230,57,70,0.1)',
                  border: '1px solid rgba(230,57,70,0.2)',
                }}
              >
                {project.icon}
              </div>
              <div className="flex flex-col gap-0.5">
                <h3 className="font-display font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                  {project.name}
                </h3>
                <span className="font-mono text-xs" style={{ color: 'var(--red)' }}>
                  {project.category}
                </span>
              </div>
            </div>
            <span
              className="font-mono text-xs px-2 py-1 rounded-full flex-shrink-0"
              style={{
                background:
                  project.status === 'Live'
                    ? 'rgba(34,197,94,0.1)'
                    : project.status === 'In Progress'
                    ? 'rgba(234,179,8,0.1)'
                    : 'rgba(230,57,70,0.1)',
                color:
                  project.status === 'Live'
                    ? '#22c55e'
                    : project.status === 'In Progress'
                    ? '#eab308'
                    : 'var(--red)',
                border: `1px solid ${
                  project.status === 'Live'
                    ? 'rgba(34,197,94,0.2)'
                    : project.status === 'In Progress'
                    ? 'rgba(234,179,8,0.2)'
                    : 'var(--border-red)'
                }`,
              }}
            >
              {project.status}
            </span>
          </div>

          {/* Tagline */}
          <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            {project.tagline}
          </p>

          {/* Description */}
          <p className="text-xs leading-relaxed flex-1" style={{ color: 'var(--text-muted)' }}>
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-xs px-2 py-0.5 rounded"
                style={{
                  background: 'var(--surface)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border)',
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2" style={{ borderTop: '1px solid var(--border)' }}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs transition-colors duration-200 animated-underline"
              style={{ color: 'var(--text-muted)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
            {project.demo !== '#' && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs transition-colors duration-200"
                style={{ color: 'var(--red)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                Live
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });

  const filtered = activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative py-40 overflow-hidden"
      style={{ background: 'var(--bg-3)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 80% 50%, rgba(230,57,70,0.04) 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col gap-4 mb-16"
        >
          <span className="section-label">03 — Projects</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="font-display text-4xl lg:text-5xl font-bold"
              style={{ letterSpacing: '-0.02em' }}
            >
              Featured <span className="gradient-text">Works</span>
            </h2>
            <p className="text-base max-w-sm" style={{ color: 'var(--text-secondary)' }}>
              10 hand-crafted projects that push boundaries across AI, IoT, and the web.
            </p>
          </div>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={headerInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex gap-2 mb-12 flex-wrap"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="font-mono text-xs px-4 py-2 rounded-full transition-all duration-300"
              style={{
                background: activeCategory === cat ? 'var(--red)' : 'var(--surface)',
                color: activeCategory === cat ? 'white' : 'var(--text-muted)',
                border: `1px solid ${activeCategory === cat ? 'var(--red)' : 'var(--border)'}`,
                boxShadow: activeCategory === cat ? '0 0 20px rgba(230,57,70,0.3)' : 'none',
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex items-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
