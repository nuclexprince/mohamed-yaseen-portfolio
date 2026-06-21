import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

// Animated avatar with cursor tracking
function CinematicAvatar({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const [blink, setBlink] = useState(false);
  const [breathing, setBreathing] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Blinking effect
  useEffect(() => {
    const doBlink = () => {
      setBlink(true);
      setTimeout(() => setBlink(false), 180);
      setTimeout(doBlink, 2800 + Math.random() * 2000);
    };
    const t = setTimeout(doBlink, 1500);
    return () => clearTimeout(t);
  }, []);

  // Breathing
  useEffect(() => {
    let frame: number;
    let t = 0;
    const animate = () => {
      t += 0.008;
      setBreathing(Math.sin(t) * 4);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Eye tracking
  const eyeOffX = mouseX * 6;
  const eyeOffY = mouseY * 6;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center"
      style={{ transform: `translateY(${breathing}px)`, transition: 'transform 0.1s ease' }}
    >
      {/* Outer glow ring */}
      <div
        className="absolute rounded-full"
        style={{
          width: 420,
          height: 420,
          background: 'radial-gradient(circle, rgba(230,57,70,0.08) 0%, transparent 70%)',
          animation: 'pulse-glow 4s ease-in-out infinite',
        }}
      />
      {/* Second ring */}
      <div
        className="absolute rounded-full border"
        style={{
          width: 360,
          height: 360,
          borderColor: 'rgba(230,57,70,0.12)',
          animation: 'rotate-slow 20s linear infinite',
        }}
      />
      {/* Third dashed ring */}
      <div
        className="absolute rounded-full"
        style={{
          width: 300,
          height: 300,
          border: '1px dashed rgba(230,57,70,0.2)',
          animation: 'rotate-slow 12s linear infinite reverse',
        }}
      />

      {/* Avatar core — abstract humanoid */}
      <div
        className="relative z-10 flex flex-col items-center"
        style={{ filter: 'drop-shadow(0 0 30px rgba(230,57,70,0.4))' }}
      >
        {/* Head */}
        <div
          className="relative rounded-full"
          style={{
            width: 140,
            height: 140,
            background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)',
            border: '2px solid rgba(230,57,70,0.3)',
            boxShadow: `
              0 0 40px rgba(230,57,70,0.2),
              0 0 80px rgba(230,57,70,0.1),
              inset 0 0 30px rgba(230,57,70,0.05)
            `,
          }}
        >
          {/* Face highlight */}
          <div
            className="absolute rounded-full"
            style={{
              width: 80,
              height: 80,
              top: 10,
              left: 10,
              background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.06), transparent)',
            }}
          />

          {/* Eyes container */}
          <div
            className="absolute flex gap-6 items-center"
            style={{ top: '40%', left: '50%', transform: 'translate(-50%, -50%)' }}
          >
            {/* Left eye */}
            <div
              className="relative rounded-full flex items-center justify-center overflow-hidden"
              style={{
                width: 28,
                height: blink ? 2 : 28,
                background: '#0a0a12',
                border: '1px solid rgba(230,57,70,0.5)',
                transition: 'height 0.08s ease',
                boxShadow: '0 0 10px rgba(230,57,70,0.4)',
              }}
            >
              {!blink && (
                <>
                  {/* Iris */}
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: 16,
                      height: 16,
                      background: 'radial-gradient(circle, #e63946 0%, #8b0000 60%, #000 100%)',
                      transform: `translate(${eyeOffX}px, ${eyeOffY}px)`,
                      boxShadow: '0 0 8px rgba(230,57,70,0.8)',
                    }}
                  />
                  {/* Pupil */}
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: 7,
                      height: 7,
                      background: '#000',
                      transform: `translate(${eyeOffX}px, ${eyeOffY}px)`,
                      zIndex: 2,
                    }}
                  />
                  {/* Eye gleam */}
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: 4,
                      height: 4,
                      background: 'rgba(255,255,255,0.8)',
                      top: 3,
                      left: 4,
                      zIndex: 3,
                    }}
                  />
                </>
              )}
            </div>

            {/* Right eye */}
            <div
              className="relative rounded-full flex items-center justify-center overflow-hidden"
              style={{
                width: 28,
                height: blink ? 2 : 28,
                background: '#0a0a12',
                border: '1px solid rgba(230,57,70,0.5)',
                transition: 'height 0.08s ease',
                boxShadow: '0 0 10px rgba(230,57,70,0.4)',
              }}
            >
              {!blink && (
                <>
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: 16,
                      height: 16,
                      background: 'radial-gradient(circle, #e63946 0%, #8b0000 60%, #000 100%)',
                      transform: `translate(${eyeOffX}px, ${eyeOffY}px)`,
                      boxShadow: '0 0 8px rgba(230,57,70,0.8)',
                    }}
                  />
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: 7,
                      height: 7,
                      background: '#000',
                      transform: `translate(${eyeOffX}px, ${eyeOffY}px)`,
                      zIndex: 2,
                    }}
                  />
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: 4,
                      height: 4,
                      background: 'rgba(255,255,255,0.8)',
                      top: 3,
                      left: 4,
                      zIndex: 3,
                    }}
                  />
                </>
              )}
            </div>
          </div>

          {/* Mouth — subtle */}
          <div
            className="absolute"
            style={{
              width: 30,
              height: 2,
              background: 'rgba(230,57,70,0.4)',
              borderRadius: 10,
              bottom: '28%',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          />

          {/* Circuit lines on face */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 140 140"
            style={{ opacity: 0.15 }}
          >
            <line x1="20" y1="70" x2="50" y2="70" stroke="#e63946" strokeWidth="0.5" />
            <line x1="90" y1="70" x2="120" y2="70" stroke="#e63946" strokeWidth="0.5" />
            <circle cx="20" cy="70" r="2" fill="#e63946" />
            <circle cx="120" cy="70" r="2" fill="#e63946" />
            <line x1="70" y1="10" x2="70" y2="30" stroke="#e63946" strokeWidth="0.5" />
            <line x1="70" y1="110" x2="70" y2="130" stroke="#e63946" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Neck */}
        <div
          style={{
            width: 30,
            height: 30,
            background: 'linear-gradient(180deg, #1a1a2e, #0f0f23)',
            border: '1px solid rgba(230,57,70,0.2)',
            borderTop: 'none',
          }}
        />

        {/* Shoulders/Body */}
        <div
          className="relative"
          style={{
            width: 180,
            height: 80,
            background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)',
            borderRadius: '40% 40% 20% 20%',
            border: '1.5px solid rgba(230,57,70,0.2)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.5), 0 0 30px rgba(230,57,70,0.1)',
            marginTop: -5,
          }}
        >
          {/* Chest circuit */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 180 80" style={{ opacity: 0.2 }}>
            <rect x="60" y="20" width="60" height="40" rx="4" stroke="#e63946" strokeWidth="0.5" fill="none" />
            <line x1="90" y1="20" x2="90" y2="60" stroke="#e63946" strokeWidth="0.5" />
            <circle cx="90" cy="40" r="6" stroke="#e63946" strokeWidth="0.5" fill="rgba(230,57,70,0.1)" />
            <circle cx="90" cy="40" r="2" fill="#e63946" />
          </svg>

          {/* Chest glow */}
          <div
            className="absolute rounded-full"
            style={{
              width: 20,
              height: 20,
              background: 'radial-gradient(circle, rgba(230,57,70,0.6), transparent)',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      {/* Floating particles around avatar */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const r = 180 + (i % 3) * 30;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        const size = 1 + (i % 3);
        return (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              background: i % 2 === 0 ? 'var(--red)' : 'rgba(255,255,255,0.5)',
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              animation: `float ${3 + (i % 3)}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
              boxShadow: i % 2 === 0 ? '0 0 6px var(--red)' : 'none',
            }}
          />
        );
      })}

      {/* Data tags floating */}
      {[
        { label: 'IoT', x: -200, y: -80 },
        { label: 'AI', x: 190, y: -60 },
        { label: 'React', x: -190, y: 60 },
        { label: 'Python', x: 180, y: 80 },
      ].map((tag, i) => (
        <motion.div
          key={tag.label}
          className="absolute font-mono text-xs glass px-3 py-1.5 rounded"
          style={{
            left: `calc(50% + ${tag.x}px)`,
            top: `calc(50% + ${tag.y}px)`,
            color: 'var(--red)',
            borderColor: 'var(--border-red)',
            fontSize: '0.65rem',
            letterSpacing: '0.1em',
            animation: `float ${4 + i}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        >
          {tag.label}
        </motion.div>
      ))}
    </div>
  );
}

// Floating particles background
function ParticleField() {
  const particles = [...Array(50)].map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 0.5 + Math.random() * 2,
    duration: 4 + Math.random() * 6,
    delay: Math.random() * 4,
    opacity: 0.1 + Math.random() * 0.4,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.id % 3 === 0 ? 'var(--red)' : 'rgba(255,255,255,0.6)',
            opacity: p.opacity,
            animation: `floatSlow ${p.duration}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
            boxShadow: p.id % 3 === 0 ? '0 0 4px var(--red)' : 'none',
          }}
        />
      ))}
      {/* Grid lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(230,57,70,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(230,57,70,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
}

export default function Hero() {
  const [mouseNorm, setMouseNorm] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 50, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 50, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5);
      const ny = (e.clientY / window.innerHeight - 0.5);
      setMouseNorm({ x: nx, y: ny });
      rawX.set(nx);
      rawY.set(ny);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [rawX, rawY]);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden grain"
      style={{
        background: 'radial-gradient(ellipse at 20% 50%, rgba(230,57,70,0.07) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(100,20,30,0.08) 0%, transparent 50%), var(--bg)',
      }}
    >
      <ParticleField />

      {/* Corner frame decorations */}
      {[
        { style: { top: '10%', left: '4%' }, rotate: 0 },
        { style: { top: '10%', right: '4%' }, rotate: 90 },
        { style: { bottom: '10%', left: '4%' }, rotate: 270 },
        { style: { bottom: '10%', right: '4%' }, rotate: 180 },
      ].map((pos, i) => (
        <div
          key={i}
          className="absolute hidden xl:block pointer-events-none"
          style={{ ...pos.style, transform: `rotate(${pos.rotate}deg)` }}
        >
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <path d="M0 15 L0 0 L15 0" stroke="rgba(230,57,70,0.3)" strokeWidth="1" />
          </svg>
        </div>
      ))}

      {/* Ambient light that follows mouse */}
      <div
        className="absolute pointer-events-none transition-all duration-700"
        style={{
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(230,57,70,0.04) 0%, transparent 70%)',
          left: `${50 + mouseNorm.x * 30}%`,
          top: `${50 + mouseNorm.y * 30}%`,
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-32">

          {/* LEFT — Text content */}
          <div className="flex flex-col gap-8 order-2 lg:order-1">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: 'var(--red)', boxShadow: '0 0 8px var(--red)', animation: 'pulse-glow 2s infinite' }}
              />
              <span className="section-label">Available for opportunities</span>
            </motion.div>

            {/* Main heading */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.0]"
                style={{ letterSpacing: '-0.02em' }}
              >
                <span style={{ color: 'var(--text-primary)' }}>Mohamed</span>
                <br />
                <span className="gradient-text">Yaseen</span>
              </motion.h1>
            </div>

            {/* Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="flex flex-col gap-1"
            >
              <div className="font-mono text-sm" style={{ color: 'var(--red)' }}>
                &gt; Computer Science | Software Developer
              </div>
              <div className="font-mono text-sm" style={{ color: 'var(--red)' }}>
                &gt; IoT Engineer | AI Enthusiast
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="text-lg leading-relaxed max-w-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              Building intelligent systems, immersive web experiences, and connected IoT solutions that bridge the digital and physical world.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.7 }}
              className="flex flex-wrap gap-4"
            >
              <button onClick={scrollToProjects} className="btn-primary">
                View Projects
              </button>
              <button onClick={scrollToContact} className="btn-ghost">
                Contact Me
              </button>
              <a
                href="data:application/pdf;base64,JVBERi0xLjM="
                download="MohamedYaseen_Resume.pdf"
                className="btn-ghost flex items-center gap-2"
                style={{ textDecoration: 'none' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Resume
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 2.0 }}
              className="flex gap-10 pt-4"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              {[
                { value: '10+', label: 'Projects Built' },
                { value: 'B.Tech', label: 'CSE (IoT)' },
                { value: '2028', label: 'Graduation' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {stat.value}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-1 lg:order-2 flex justify-center"
            style={{ perspective: 1000 }}
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                width: 420,
                height: 420,
              }}
            >
              <CinematicAvatar mouseX={mouseNorm.x} mouseY={mouseNorm.y} />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Side decorations */}
      <div
        className="hidden lg:flex absolute left-8 bottom-32 flex-col items-center gap-4"
        style={{ writingMode: 'vertical-rl' }}
      >
        <span className="font-mono text-xs tracking-widest" style={{ color: 'var(--text-muted)' }}>
          YASEEN.DEV
        </span>
        <div className="w-px h-20" style={{ background: 'linear-gradient(180deg, transparent, var(--border-red))' }} />
      </div>

      <div className="hidden lg:flex absolute right-8 bottom-32 flex-col items-center gap-4">
        <div className="w-px h-20" style={{ background: 'linear-gradient(180deg, transparent, var(--border-red))' }} />
        <span
          className="font-mono text-xs tracking-widest"
          style={{ color: 'var(--text-muted)', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          2024 — 2028
        </span>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={scrollToAbout}
      >
        <span className="section-label text-xs">Scroll</span>
        <div
          className="w-5 h-8 rounded-full border flex items-start justify-center pt-1.5"
          style={{ borderColor: 'var(--border-red)' }}
        >
          <div
            className="w-1 h-2 rounded-full"
            style={{ background: 'var(--red)', animation: 'scrollPulse 1.5s ease-in-out infinite' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
