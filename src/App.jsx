import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

// Component Imports
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showBlogNotice, setShowBlogNotice] = useState(false);
  const sectionsRef = useRef([]);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    if (!isLoading) {
      window.scrollTo(0, 0);
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
      
      lenisRef.current = new Lenis({ duration: 1.2, smooth: true });

      const raf = (time) => {
        lenisRef.current.raf(time);
        ScrollTrigger.update();
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);

      // Section Fade-in Logic
      setTimeout(() => {
        const sections = gsap.utils.toArray('section');
        sections.forEach((section) => {
          gsap.fromTo(
            section,
            { opacity: 0, y: 60 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                end: 'bottom 60%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        ScrollTrigger.refresh();
      }, 100);

      return () => {
        if (lenisRef.current) lenisRef.current.destroy();
        ScrollTrigger.getAll().forEach((st) => st.kill());
        document.body.style.overflow = "auto";
      };
    }
  }, [isLoading]);

  // Show the blog notification after the loader finishes on every full page load.
  useEffect(() => {
    if (isLoading) return;

    setShowBlogNotice(true);

    const dismissTimer = window.setTimeout(() => {
      setShowBlogNotice(false);
    }, 40000);

    return () => window.clearTimeout(dismissTimer);
  }, [isLoading]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Sahil_Hirve_123B2B312_TY_A.pdf';
    link.download = 'Sahil_Hirve_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;
    if (lenisRef.current) lenisRef.current.scrollTo(section);
    else section.scrollIntoView({ behavior: 'smooth' });
  };

  const addToRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) sectionsRef.current.push(el);
  };

  return (
    <div className="bg-black">
      <AnimatePresence>
        {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <motion.div
        className="text-gray-200 overflow-x-hidden scroll-smooth"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <Navbar scrollToSection={scrollToSection} />

        <Hero scrollToSection={scrollToSection} addToRefs={addToRefs} handleDownload={handleDownload} />

        <Education addToRefs={addToRefs} />

        <Projects addToRefs={addToRefs} />

        <Achievements addToRefs={addToRefs} />

        <Skills addToRefs={addToRefs} />

        {/* Note: Contact component contains the 'About Me' and 'Form' section with id="about" */}
        <Contact addToRefs={addToRefs} />

        <footer className="text-center py-6 bg-black text-gray-500 border-t border-gray-800">
          © {new Date().getFullYear()} Sahil Hirve | All Rights Reserved
        </footer>

        {/* Blog notification shown on each full page load */}
        <AnimatePresence>
          {showBlogNotice && (
            <motion.aside
              initial={{ opacity: 0, x: 28, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 18, y: 4, scale: 0.97 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="fixed bottom-5 right-5 z-[1000] w-[min(290px,calc(100vw-2.5rem))] rounded-xl border border-orange-500/40 bg-[#171717]/95 p-4 text-white shadow-2xl shadow-black/50 backdrop-blur-md"
              role="dialog"
              aria-label="Visit The 2AM Idea blog"
            >
              <button
                type="button"
                onClick={() => setShowBlogNotice(false)}
                aria-label="Close blog notification"
                className="absolute right-3 top-3 rounded-full p-1 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <span aria-hidden="true" className="block text-lg leading-none">×</span>
              </button>

              <div className="mb-2 flex items-center gap-2">
                <span className="text-orange-400" aria-hidden="true">✦</span>
                <span className="text-[11px] font-bold tracking-[0.18em] text-orange-400">THE 2AM IDEA</span>
              </div>
              <p className="pr-5 text-sm font-semibold leading-snug">A little space for thoughts beyond work.</p>
              <p className="mt-1 text-xs leading-relaxed text-gray-400">Ideas, experiences and perspectives worth sharing.</p>

              <a
                href="/sahil-portfolio/blog1/the2amidea.html"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-orange-400 transition-colors hover:text-orange-300"
              >
                Explore the blog <span aria-hidden="true">↗</span>
              </a>
            </motion.aside>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
