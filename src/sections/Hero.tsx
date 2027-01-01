import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Layers, ShieldCheck, Zap } from 'lucide-react';

const capabilities = [
  {
    id: 'ai',
    code: '01',
    title: 'AI & Automation',
    detail: 'Custom agents, workflow pipelines & intelligent assistants',
    icon: Cpu,
    status: 'Active',
  },
  {
    id: 'software',
    code: '02',
    title: 'Web & Custom Software',
    detail: 'Full-stack apps, SaaS platforms, APIs & dashboards',
    icon: Layers,
    status: '7-Day Sprint',
  },
  {
    id: 'support',
    code: '03',
    title: 'Lifetime Support',
    detail: 'Monitoring, bug fixes & updates at ₹0/mo',
    icon: ShieldCheck,
    status: 'Included',
  },
];

const Hero = () => {
  const [activeId, setActiveId] = useState<string>('ai');

  return (
    <section id="home" className="relative min-h-[90svh] flex flex-col justify-center pt-20 pb-12 overflow-hidden bg-background">
      {/* Subtle ambient glow and grid */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] opacity-20 bg-[radial-gradient(circle_at_center,_var(--color-primary)_0%,_transparent_60%)] blur-[100px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10 h-full">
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

        {/* Architectural Systems & Delivery Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
          className="relative w-full max-w-lg mx-auto lg:ml-auto"
        >
          <div className="bg-surface/90 border border-border rounded-2xl p-6 md:p-7 backdrop-blur-sm shadow-2xl">
            <div className="flex items-center justify-between pb-5 mb-6 border-b border-border">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs font-mono uppercase tracking-widest text-muted">
                  TBY / Delivery Engine
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-text bg-background border border-border px-2.5 py-1 rounded-full">
                <Zap size={12} className="text-primary" />
                7-Day Launch
              </span>
            </div>

            <div className="space-y-3 mb-6">
              {capabilities.map((item) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-start gap-4 ${
                      isActive
                        ? 'bg-background border-white/25'
                        : 'bg-background/40 border-border hover:border-white/15'
                    }`}
                  >
                    <div
                      className={`p-2.5 rounded-lg border transition-colors ${
                        isActive
                          ? 'bg-primary text-black border-primary'
                          : 'bg-surface text-muted border-border'
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-sm font-semibold text-text">
                          <span className="font-mono text-xs text-muted mr-2">{item.code}</span>
                          {item.title}
                        </span>
                        <span className="text-[11px] font-mono text-muted shrink-0">
                          {item.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted leading-relaxed">{item.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-3 pt-5 border-t border-border tabular-nums">
              <div>
                <p className="text-lg md:text-xl font-bold text-text">≤ 7 Days</p>
                <p className="text-[11px] text-muted uppercase tracking-wider mt-0.5">Delivery</p>
              </div>
              <div>
                <p className="text-lg md:text-xl font-bold text-text">Lifetime</p>
                <p className="text-[11px] text-muted uppercase tracking-wider mt-0.5">Support</p>
              </div>
              <div>
                <p className="text-lg md:text-xl font-bold text-text">₹4,999+</p>
                <p className="text-[11px] text-muted uppercase tracking-wider mt-0.5">Starting</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
