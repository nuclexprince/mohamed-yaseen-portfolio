import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: '' }));
  };

  const socialLinks = [
    {
      name: 'Email',
      value: 'nuclexprince@gmail.com',
      href: 'mailto:nuclexprince@gmail.com',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      value: 'mohamed-yaseen',
      href: 'https://www.linkedin.com/in/mohamed-yaseen-b42699354',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
          <rect x="2" y="9" width="4" height="12"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      ),
    },
    {
      name: 'GitHub',
      value: 'github.com/Yaseen',
      href: 'https://github.com/',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-40 overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 50% 0%, rgba(230,57,70,0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 0% 100%, rgba(230,57,70,0.04) 0%, transparent 40%)
          `,
        }}
      />
      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(230,57,70,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,70,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-20 flex flex-col gap-4"
        >
          <span className="section-label">09 — Contact</span>
          <h2
            className="font-display text-4xl lg:text-6xl font-bold"
            style={{ letterSpacing: '-0.02em' }}
          >
            Let's Build Something <span className="gradient-text-red">Extraordinary</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Whether you have a project idea, collaboration opportunity, or just want to connect — I'm always open to a conversation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT — Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="flex flex-col gap-10"
          >
            {/* Intro text */}
            <div className="flex flex-col gap-4">
              <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Open to{' '}
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>internship opportunities</span>,{' '}
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>freelance projects</span>, and{' '}
                <span style={{ color: 'var(--red)' }}>collaborations</span> in IoT, AI, and full-stack development.
              </p>
            </div>

            {/* Social links */}
            <div className="flex flex-col gap-4">
              {socialLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-lg group"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                  }}
                  whileHover={{
                    borderColor: 'rgba(230,57,70,0.4)',
                    backgroundColor: 'rgba(230,57,70,0.04)',
                    x: 4,
                  }}
                  data-cursor="hover"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(230,57,70,0.1)',
                      border: '1px solid var(--border-red)',
                      color: 'var(--red)',
                    }}
                  >
                    {link.icon}
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                      {link.name}
                    </span>
                    <span
                      className="text-sm font-medium truncate"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {link.value}
                    </span>
                  </div>
                  <svg
                    className="ml-auto flex-shrink-0"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--text-muted)"
                    strokeWidth="2"
                  >
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </motion.a>
              ))}
            </div>

            {/* Download resume */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div
                className="glass-red rounded-lg p-6 flex items-center justify-between gap-4"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-display font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Download Resume
                  </span>
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Mohamed Yaseen — Full CV & Portfolio
                  </span>
                </div>
                <a
                  href="#"
                  download="MohamedYaseen_Resume.pdf"
                  className="btn-primary flex items-center gap-2 flex-shrink-0"
                  style={{ padding: '10px 20px', fontSize: '0.75rem' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Download
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-red rounded-lg p-12 flex flex-col items-center gap-6 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="w-20 h-20 rounded-full flex items-center justify-center text-3xl"
                    style={{
                      background: 'rgba(34,197,94,0.1)',
                      border: '2px solid rgba(34,197,94,0.3)',
                      boxShadow: '0 0 30px rgba(34,197,94,0.2)',
                    }}
                  >
                    ✓
                  </motion.div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display font-bold text-xl" style={{ color: 'var(--text-primary)' }}>
                      Message Sent!
                    </h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      Thanks for reaching out. I'll get back to you within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => { setStatus('idle'); setForm({ name: '', email: '', message: '' }); }}
                    className="btn-ghost text-xs py-2 px-6"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="glass rounded-lg p-8 flex flex-col gap-6"
                  style={{ border: '1px solid var(--border)' }}
                >
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="input-field"
                    />
                    {errors.name && (
                      <span className="font-mono text-xs" style={{ color: 'var(--red)' }}>
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="input-field"
                    />
                    {errors.email && (
                      <span className="font-mono text-xs" style={{ color: 'var(--red)' }}>
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or idea..."
                      rows={5}
                      className="input-field resize-none"
                    />
                    {errors.message && (
                      <span className="font-mono text-xs" style={{ color: 'var(--red)' }}>
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    {status === 'sending' ? (
                      <>
                        <div
                          className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"
                        />
                        Transmitting...
                      </>
                    ) : (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="22" y1="2" x2="11" y2="13"/>
                          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
                    Or reach me directly at{' '}
                    <a
                      href="mailto:nuclexprince@gmail.com"
                      style={{ color: 'var(--red)' }}
                      className="animated-underline"
                    >
                      nuclexprince@gmail.com
                    </a>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
