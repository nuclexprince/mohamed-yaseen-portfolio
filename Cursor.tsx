import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const posts = [
  {
    id: 1,
    category: 'IoT',
    title: 'Building Real-Time IoT Dashboards with MQTT & React',
    excerpt:
      'A deep dive into architecting low-latency IoT data pipelines using MQTT broker patterns, WebSocket bridges, and real-time React state management.',
    content:
      'In this article, we explore the architecture of a production-ready IoT dashboard. The challenge: streaming data from 50+ sensors with sub-100ms latency to a browser dashboard. We use MQTT as the core protocol, bridge it via Mosquitto, and consume it in React using custom WebSocket hooks. Key patterns include message deduplication, time-series buffering, and graceful reconnection strategies.',
    date: 'Jan 2025',
    readTime: '8 min',
    tags: ['IoT', 'MQTT', 'React', 'WebSocket'],
    icon: '📡',
  },
  {
    id: 2,
    category: 'Computer Vision',
    title: 'Air Writing: Hand Gesture Recognition with MediaPipe',
    excerpt:
      'How I built a computer vision system that recognizes air-written characters in real time using MediaPipe Hands and custom gesture classifiers.',
    content:
      'Air writing requires solving three distinct problems: hand detection, fingertip tracking, and character recognition. MediaPipe provides the first two with remarkable accuracy. The third required building a custom trajectory classifier using DTW (Dynamic Time Warping) for comparing gesture paths against template strokes. I also implemented smoothing algorithms to reduce jitter noise from camera input.',
    date: 'Dec 2024',
    readTime: '12 min',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'CV'],
    icon: '✍️',
  },
  {
    id: 3,
    category: 'Engineering',
    title: 'Why Every Developer Should Learn Digital Systems',
    excerpt:
      'Understanding gates, flip-flops, and logic circuits makes you a fundamentally better programmer — here\'s why.',
    content:
      'When I started studying digital systems in my first semester, I didn\'t see the connection to software. By the end, I understood why computers work the way they do at a fundamental level. Concepts like clock cycles, propagation delay, and state machines directly translate to better understanding of CPU performance, race conditions in concurrent systems, and hardware-software interfaces.',
    date: 'Nov 2024',
    readTime: '6 min',
    tags: ['Digital Systems', 'Engineering', 'Theory'],
    icon: '⚙️',
  },
  {
    id: 4,
    category: 'AI',
    title: 'Signal-Ø: Designing an AI Ranking System from Scratch',
    excerpt:
      'A behind-the-scenes breakdown of the Signal-Ø project — the architecture decisions, ranking algorithm design, and lessons learned.',
    content:
      'Signal-Ø started as an academic experiment and evolved into a production-grade AI ranking system. The core challenge: ranking ambiguous entities with incomplete data. I explored several approaches — Elo rating systems, PageRank variants, and Bayesian inference. The final architecture uses a weighted ensemble of these methods, with a confidence score that triggers human review when certainty drops below a threshold.',
    date: 'Oct 2024',
    readTime: '10 min',
    tags: ['AI', 'Algorithm Design', 'Python'],
    icon: '📡',
  },
  {
    id: 5,
    category: 'Web',
    title: 'Cinematic Web Design: The Art of Scroll Storytelling',
    excerpt:
      'How to design scroll-driven narrative experiences that feel like films — techniques, tools, and motion philosophy.',
    content:
      'Great web design borrows from film — pacing, reveal, tension, and resolution. Scroll storytelling applies these cinematic principles to the web. I break down three core techniques: parallax layering for depth, reveal animations that maintain narrative flow, and the "camera cut" transition between sections. Tools: Framer Motion for React, GSAP ScrollTrigger for timeline control, and CSS backdrop-filter for glass effects.',
    date: 'Sep 2024',
    readTime: '7 min',
    tags: ['Web Design', 'GSAP', 'Framer Motion', 'UI'],
    icon: '🎬',
  },
  {
    id: 6,
    category: 'IoT',
    title: 'Microprocessor Architecture: From Gates to Algorithms',
    excerpt:
      'Connecting the dots between transistor-level hardware and high-level software performance — a developer\'s guide to microprocessors.',
    content:
      'Most developers treat the CPU as a black box. Understanding even the basics of microprocessor architecture — pipeline stages, cache hierarchy, branch prediction — dramatically improves your ability to write performant code. I walk through the key concepts every developer should know, with practical examples of how architecture knowledge applies to real-world optimization.',
    date: 'Aug 2024',
    readTime: '9 min',
    tags: ['Microprocessor', 'Systems', 'Performance'],
    icon: '💻',
  },
];

const categoryColors: Record<string, string> = {
  IoT: 'var(--red)',
  'Computer Vision': '#8b5cf6',
  Engineering: '#06b6d4',
  AI: '#f59e0b',
  Web: '#22c55e',
};

function BlogCard({ post, index }: { post: typeof posts[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: 'easeOut' }}
    >
      <div
        className="blog-card"
        onClick={() => setExpanded(!expanded)}
        data-cursor="hover"
      >
        {/* Top bar */}
        <div
          className="absolute top-0 left-0 w-0.5 h-full transition-all duration-300"
          style={{
            background: categoryColors[post.category] || 'var(--red)',
            opacity: expanded ? 1 : 0,
          }}
        />

        <div className="flex flex-col gap-4">
          {/* Header row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-xl">{post.icon}</span>
              <span
                className="font-mono text-xs px-2 py-1 rounded"
                style={{
                  background: `${categoryColors[post.category] || 'var(--red)'}22`,
                  color: categoryColors[post.category] || 'var(--red)',
                  border: `1px solid ${categoryColors[post.category] || 'var(--red)'}44`,
                }}
              >
                {post.category}
              </span>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                {post.readTime} read
              </span>
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                {post.date}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3
            className="font-display font-bold text-lg leading-snug transition-colors duration-200"
            style={{ color: expanded ? 'var(--text-primary)' : 'var(--text-secondary)' }}
          >
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {post.excerpt}
          </p>

          {/* Expanded content */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                style={{ overflow: 'hidden' }}
              >
                <div
                  className="pt-4 mt-2 text-sm leading-relaxed"
                  style={{
                    color: 'var(--text-secondary)',
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  {post.content}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tags & CTA */}
          <div className="flex items-center justify-between flex-wrap gap-3 pt-2">
            <div className="flex gap-2 flex-wrap">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-2 py-0.5 rounded"
                  style={{
                    background: 'var(--surface)',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border)',
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
            <span
              className="font-mono text-xs flex items-center gap-1 transition-colors duration-200"
              style={{ color: expanded ? 'var(--red)' : 'var(--text-muted)' }}
            >
              {expanded ? '↑ Collapse' : '↓ Read more'}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Blog() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });

  return (
    <section
      id="blog"
      className="relative py-40 overflow-hidden"
      style={{ background: 'var(--bg-2)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 30% 70%, rgba(230,57,70,0.04) 0%, transparent 50%)`,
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
          <span className="section-label">08 — Dev Notes</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="font-display text-4xl lg:text-5xl font-bold"
              style={{ letterSpacing: '-0.02em' }}
            >
              Engineering <span className="gradient-text">Insights</span>
            </h2>
            <p className="text-base max-w-sm" style={{ color: 'var(--text-secondary)' }}>
              Technical breakdowns, project postmortems, and engineering philosophy.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {posts.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>

        {/* Coming soon */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center glass rounded-lg p-8 flex flex-col items-center gap-4"
          style={{ border: '1px dashed var(--border)' }}
        >
          <span className="text-2xl">📝</span>
          <div className="flex flex-col gap-1 items-center">
            <span className="font-display font-semibold" style={{ color: 'var(--text-secondary)' }}>
              More articles coming soon
            </span>
            <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              Subscribe for updates when new engineering posts go live
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
