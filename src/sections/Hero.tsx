import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Scene = lazy(() => import('../components/Scene').then((m) => ({ default: m.Scene })));

const Hero = () => {
  const [shouldRender3D, setShouldRender3D] = useState(false);

  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop || prefersReducedMotion) return;

    let loaded = false;
    const loadScene = () => {
      if (loaded) return;
      loaded = true;
      setShouldRender3D(true);
      cleanup();
    };

    const events = ['pointerdown', 'mousemove', 'scroll', 'keydown', 'touchstart'] as const;
    events.forEach((evt) => window.addEventListener(evt, loadScene, { once: true, passive: true }));
    const timer = window.setTimeout(loadScene, 5000);

    function cleanup() {
      events.forEach((evt) => window.removeEventListener(evt, loadScene));
      window.clearTimeout(timer);
    }

    return cleanup;
  }, []);

  return (
    <section id="home" className="relative min-h-[90svh] flex flex-col justify-center pt-20 overflow-hidden bg-background">
      {/* Premium glow and grid */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] opacity-20 bg-[radial-gradient(circle_at_center,_var(--color-primary)_0%,_transparent_60%)] blur-[100px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 h-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-xl pt-12 lg:pt-0"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-muted tracking-wide uppercase">Available for projects</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.08] mb-8 text-text">
            Technology. <br />
            <span className="text-muted">Built for Business.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted mb-12 leading-relaxed max-w-prose">
            Tech By Yug is a technology agency based in Surat, Gujarat. We build websites, custom software, and AI automation for businesses, delivered within a week and backed by lifetime support.
          </p>
          
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <a 
              href="#contact" 
              className="px-8 py-4 bg-primary hover:bg-primary-hover text-black rounded-full font-medium flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.97]"
            >
              Start a Project
              <ArrowRight size={18} />
            </a>
            <a 
              href="#services" 
              className="px-8 py-4 bg-transparent hover:bg-surface border border-border text-text rounded-full font-medium flex items-center justify-center transition-[background-color,border-color,transform] duration-150 active:scale-[0.97]"
            >
              Explore Services
            </a>
          </div>
        </motion.div>

        {/* 3D Scene Container with lightweight CSS geometric backdrop */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          className="relative h-[40vh] md:h-[50vh] lg:h-[80vh] w-full flex items-center justify-center"
        >
          {!shouldRender3D && (
            <div className="relative w-56 h-56 md:w-72 md:h-72 flex items-center justify-center pointer-events-none" aria-hidden="true">
              <div className="absolute inset-0 rounded-full border border-white/15 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.16),transparent_65%)]" />
              <div className="absolute inset-6 rounded-full border border-white/10 rotate-45" />
              <div className="w-28 h-28 md:w-36 md:h-36 rotate-12 border border-white/25 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0.02))]" />
            </div>
          )}
          <div className="absolute inset-0 mask-image-radial-gradient">
            {shouldRender3D && (
              <Suspense fallback={null}>
                <Scene />
              </Suspense>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
