import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';

import Cursor from './components/Cursor';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Technologies from './components/Technologies';
import Tools from './components/Tools';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MarqueeStrip from './components/MarqueeStrip';

export default function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <div className="grain">
      {/* Custom Cursor */}
      <Cursor />

      {/* Loading screen */}
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {/* Main site */}
      {!loading && (
        <>
          <ScrollProgress />
          <Navbar />
          <main>
            <Hero />
            <MarqueeStrip />
            <About />
            <Journey />
            <Projects />
            <MarqueeStrip />
            <Skills />
            <Technologies />
            <Tools />
            <Blog />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
