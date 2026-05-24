/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar, Hero, About, Skills, Contact, Footer } from "./components/Portfolio";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen selection:bg-brand-primary selection:text-white bg-bg-dark">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-primary z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />

        {/* Dynamic Project/Work Highlight Section */}
        <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4"
            >
              Recent <span className="text-brand-primary italic opacity-80">Innovations</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-white/40 max-w-lg normal-case font-light"
            >
              Exploring the intersection of creativity and computation through hands-on AI projects and interactive experiences.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-white/10 group overflow-hidden flex flex-col"
            >
              <div className="aspect-video bg-white/[0.02] flex items-center justify-center p-12 overflow-hidden relative border-b border-white/10">
                <div className="absolute inset-0 bg-brand-primary/5 blur-3xl group-hover:bg-brand-primary/10 transition-all duration-700" />
                <span className="relative z-10 text-[10px] font-mono tracking-widest text-brand-primary uppercase">Game Development</span>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-end mb-6">
                  <h3 className="text-2xl font-black uppercase tracking-tight">MineSweeper</h3>
                  <span className="text-[9px] font-bold text-white/30 tracking-widest">2026.04</span>
                </div>
                <p className="text-white/50 leading-relaxed text-sm normal-case font-light mb-8">
                  A classic MineSweeper game rebuilt with modern logic and a clean user interface.
                </p>
                <a 
                  href="https://ai.studio/apps/fdcaf589-e528-4201-90e8-0a0cfa65451d" 
                  target="_blank" 
                  rel="noreferrer"
                  className="mt-auto text-[10px] uppercase tracking-widest font-bold border-b border-brand-primary/30 pb-1 self-start hover:text-brand-primary transition-colors"
                >
                  Play Game
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="border border-white/10 group overflow-hidden flex flex-col"
            >
              <div className="aspect-video bg-white/[0.02] flex items-center justify-center p-12 overflow-hidden relative border-b border-white/10">
                <div className="absolute inset-0 bg-brand-secondary/5 blur-3xl group-hover:bg-brand-secondary/10 transition-all duration-700" />
                <span className="relative z-10 text-[10px] font-mono tracking-widest text-brand-secondary uppercase">Project Archive</span>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-end mb-6">
                  <h3 className="text-2xl font-black uppercase tracking-tight">Ready Projects</h3>
                  <span className="text-[9px] font-bold text-white/30 tracking-widest">Ongoing</span>
                </div>
                <p className="text-white/50 leading-relaxed text-sm normal-case font-light mb-8">
                  A collection of completed projects and ongoing technical experiments in AI and robotics.
                </p>
                <a 
                  href="https://drive.google.com/drive/folders/1bimt_76NJtEXsXDYRQbRkNwmH4Y4ILQu?usp=sharing" 
                  target="_blank" 
                  rel="noreferrer"
                  className="mt-auto text-[10px] uppercase tracking-widest font-bold border-b border-brand-secondary/30 pb-1 self-start hover:text-brand-secondary transition-colors"
                >
                  Open Folder
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-20 flex flex-col items-center border-t border-white/10 pt-12"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 mb-6">Access Full Portfolio</p>
            <a 
              href="https://drive.google.com/drive/folders/1bimt_76NJtEXsXDYRQbRkNwmH4Y4ILQu?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="px-12 py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-xs hover:bg-brand-primary hover:text-white transition-all transform hover:scale-105"
            >
              Explore All Files (G-Drive)
            </a>
          </motion.div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
