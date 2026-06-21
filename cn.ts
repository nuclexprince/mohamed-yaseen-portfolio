@import "tailwindcss";

:root {
  --red: #e63946;
  --red-glow: rgba(230, 57, 70, 0.5);
  --red-dim: rgba(230, 57, 70, 0.15);
  --bg: #060608;
  --bg-2: #0d0d12;
  --bg-3: #111118;
  --surface: rgba(255,255,255,0.03);
  --surface-2: rgba(255,255,255,0.06);
  --border: rgba(255,255,255,0.08);
  --border-red: rgba(230,57,70,0.3);
  --text-primary: #f0f0f5;
  --text-secondary: rgba(240,240,245,0.55);
  --text-muted: rgba(240,240,245,0.3);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  overflow-x: hidden;
}

body {
  background: var(--bg);
  color: var(--text-primary);
  font-family: 'Inter', sans-serif;
  overflow-x: hidden;
  cursor: none;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Custom scrollbar */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--red); border-radius: 2px; }
::-webkit-scrollbar-thumb:hover { background: #ff4757; }

/* Custom cursor */
.cursor-dot {
  width: 8px;
  height: 8px;
  background: var(--red);
  border-radius: 50%;
  position: fixed;
  top: 0; left: 0;
  pointer-events: none;
  z-index: 99999;
  transition: transform 0.1s ease;
  mix-blend-mode: normal;
  box-shadow: 0 0 12px var(--red), 0 0 24px var(--red-glow);
}

.cursor-ring {
  width: 36px;
  height: 36px;
  border: 1.5px solid rgba(230,57,70,0.6);
  border-radius: 50%;
  position: fixed;
  top: 0; left: 0;
  pointer-events: none;
  z-index: 99998;
  transition: transform 0.15s ease, width 0.3s ease, height 0.3s ease, opacity 0.3s ease;
}

.cursor-ring.hovering {
  width: 56px;
  height: 56px;
  border-color: var(--red);
  background: rgba(230,57,70,0.05);
}

/* Grain texture overlay */
.grain::before {
  content: '';
  position: fixed;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
  opacity: 0.025;
  pointer-events: none;
  z-index: 99990;
  animation: grainShift 0.5s steps(2) infinite;
}

@keyframes grainShift {
  0%   { transform: translate(0, 0); }
  25%  { transform: translate(-2%, -4%); }
  50%  { transform: translate(-4%, 2%); }
  75%  { transform: translate(2%, -2%); }
  100% { transform: translate(4%, 4%); }
}

/* Typography */
.font-display { font-family: 'Space Grotesk', sans-serif; }
.font-mono { font-family: 'JetBrains Mono', monospace; }

/* Glow effects */
.glow-red {
  box-shadow: 0 0 20px var(--red-glow), 0 0 60px rgba(230,57,70,0.2);
}

.text-glow-red {
  text-shadow: 0 0 20px var(--red-glow), 0 0 40px rgba(230,57,70,0.3);
}

.glow-border {
  border: 1px solid var(--border-red);
  box-shadow: 0 0 20px rgba(230,57,70,0.1), inset 0 0 20px rgba(230,57,70,0.05);
}

/* Glass morphism */
.glass {
  background: var(--surface);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border);
}

.glass-red {
  background: rgba(230,57,70,0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border-red);
}

/* Gradient text */
.gradient-text {
  background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 50%, var(--red) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.gradient-text-red {
  background: linear-gradient(90deg, var(--red), #ff6b6b, var(--red));
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 3s linear infinite;
}

@keyframes shimmer {
  0% { background-position: 0% center; }
  100% { background-position: 200% center; }
}

/* Animated underline */
.animated-underline {
  position: relative;
}
.animated-underline::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--red);
  transition: width 0.4s ease;
  box-shadow: 0 0 8px var(--red);
}
.animated-underline:hover::after { width: 100%; }

/* Section styles */
.section-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.3em;
  color: var(--red);
  text-transform: uppercase;
}

/* Floating animation */
@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-12px) rotate(1deg); }
  66% { transform: translateY(-6px) rotate(-1deg); }
}

@keyframes floatSlow {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px var(--red-glow); }
  50% { box-shadow: 0 0 40px var(--red-glow), 0 0 80px rgba(230,57,70,0.2); }
}

@keyframes rotate-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes blink {
  0%, 90%, 100% { transform: scaleY(1); }
  95% { transform: scaleY(0.05); }
}

@keyframes breathe {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.012); }
}

/* Scanline effect */
.scanlines::before {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0,0,0,0.08) 2px,
    rgba(0,0,0,0.08) 4px
  );
  pointer-events: none;
  z-index: 1;
}

/* Timeline */
.timeline-line {
  background: linear-gradient(180deg, transparent, var(--red), var(--red), transparent);
}

/* Skill orb */
.skill-orb {
  position: relative;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, rgba(230,57,70,0.3), rgba(230,57,70,0.05));
  border: 1px solid rgba(230,57,70,0.3);
  transition: all 0.3s ease;
  cursor: pointer;
}
.skill-orb:hover {
  transform: scale(1.1);
  box-shadow: 0 0 30px var(--red-glow);
  border-color: var(--red);
}

/* Scroll indicator */
@keyframes scrollPulse {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(12px); opacity: 0; }
}

/* Nav styles */
.nav-link {
  position: relative;
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  color: var(--text-secondary);
  transition: color 0.3s ease;
  cursor: pointer;
}
.nav-link:hover { color: var(--text-primary); }
.nav-link.active { color: var(--red); }

/* Button styles */
.btn-primary {
  background: var(--red);
  color: white;
  border: none;
  padding: 14px 32px;
  border-radius: 2px;
  font-size: 0.8rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  font-weight: 500;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 0 20px rgba(230,57,70,0.3);
}
.btn-primary::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.1), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.btn-primary:hover {
  box-shadow: 0 0 40px rgba(230,57,70,0.5), 0 0 80px rgba(230,57,70,0.2);
  transform: translateY(-1px);
}
.btn-primary:hover::before { opacity: 1; }

.btn-ghost {
  background: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border);
  padding: 13px 31px;
  border-radius: 2px;
  font-size: 0.8rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn-ghost:hover {
  border-color: var(--red);
  color: var(--red);
  box-shadow: 0 0 20px rgba(230,57,70,0.15);
}

/* Card tilt */
.tilt-card {
  transform-style: preserve-3d;
  transition: transform 0.15s ease;
}

/* Project card */
.project-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 4px;
  overflow: hidden;
  transition: all 0.4s ease;
  position: relative;
}
.project-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(230,57,70,0.05), transparent);
  opacity: 0;
  transition: opacity 0.4s ease;
  z-index: 0;
}
.project-card:hover {
  border-color: var(--border-red);
  box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(230,57,70,0.1);
  transform: translateY(-4px);
}
.project-card:hover::before { opacity: 1; }

/* Input styles */
.input-field {
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text-primary);
  padding: 14px 18px;
  border-radius: 2px;
  font-size: 0.9rem;
  width: 100%;
  outline: none;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
}
.input-field:focus {
  border-color: var(--red);
  box-shadow: 0 0 20px rgba(230,57,70,0.1);
}
.input-field::placeholder { color: var(--text-muted); }

/* Selection */
::selection {
  background: rgba(230,57,70,0.3);
  color: white;
}

/* Blog card */
.blog-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 28px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}
.blog-card::before {
  content: '';
  position: absolute;
  left: 0; top: 0;
  width: 2px; height: 100%;
  background: var(--red);
  transform: scaleY(0);
  transition: transform 0.3s ease;
  transform-origin: top;
}
.blog-card:hover { border-color: rgba(230,57,70,0.2); transform: translateX(4px); }
.blog-card:hover::before { transform: scaleY(1); }

/* Section transition divider */
.section-divider {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-red), transparent);
  position: relative;
}
.section-divider::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
  box-shadow: 0 0 10px var(--red);
}

/* Parallax text */
.parallax-text {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(4rem, 12vw, 12rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255,255,255,0.04);
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
}

/* Neon text */
.neon-text {
  color: var(--red);
  text-shadow:
    0 0 7px var(--red),
    0 0 10px var(--red),
    0 0 21px var(--red);
}

/* Backdrop text blur overlay */
.text-backdrop {
  background: linear-gradient(180deg, transparent 0%, var(--bg) 100%);
}

/* Responsive utilities */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

@media (max-width: 768px) {
  body { cursor: auto; }
  .cursor-dot, .cursor-ring { display: none; }
}
