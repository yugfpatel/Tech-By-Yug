import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';

const MinimalObject3D = lazy(() =>
  import('../components/MinimalObject3D').then((m) => ({ default: m.MinimalObject3D }))
);

const Hero = () => {
  const [show3D] = useState(() =>
    typeof window !== 'undefined'
      ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  return (
    <section id="home" className="relative min-h-[85svh] flex flex-col justify-center pt-28 pb-16 overflow-x-clip bg-background">
      {/* Subtle ambient glow and grid */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] opacity-15 bg-[radial-gradient(circle_at_center,_var(--color-primary)_0%,_transparent_60%)] blur-[100px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

      <div className="container mx-auto max-w-6xl px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="lg:col-span-6 min-w-0"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.06] mb-6 text-text break-words min-w-0">
            Technology.
            <br />
            <span className="text-muted">Built for Business.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted mb-10 leading-relaxed max-w-xl">
            Websites, software, and AI automation delivered within a week with lifetime support.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="px-7 py-3.5 bg-primary hover:bg-primary-hover text-black rounded-full font-medium inline-flex items-center justify-center transition-colors duration-150 active:scale-[0.98]"
            >
              Start a Project
            </a>
            <a
              href="#services"
              className="px-7 py-3.5 bg-transparent hover:bg-surface border border-border text-text rounded-full font-medium inline-flex items-center justify-center transition-colors duration-150 active:scale-[0.98]"
            >
              Explore Services
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="lg:col-span-6 relative h-[360px] md:h-[440px] lg:h-[520px] w-full flex items-center justify-center"
        >
          {show3D ? (
            <Suspense fallback={null}>
              <MinimalObject3D />
            </Suspense>
          ) : (
            <div className="relative w-56 h-56 flex items-center justify-center pointer-events-none" aria-hidden="true">
              <div className="absolute inset-0 rounded-full border border-white/15" />
              <div className="w-36 h-36 rounded-full border border-white/25" />
              <div className="w-10 h-10 rounded-full bg-white/80" />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
