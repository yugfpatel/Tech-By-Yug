import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useIsDesktopPointer } from '../hooks/useIsDesktopPointer';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
];

const About = () => {
  const isDesktopPointer = useIsDesktopPointer();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <div className="bg-background min-h-screen pt-32 pb-20 overflow-hidden">
      <SEO
        title="About Tech By Yug | Technology. Built With Purpose."
        description="Tech By Yug builds custom websites, software, AI automation, and mobile apps for businesses, with lifetime support included on every project."
        path="/about"
        breadcrumbs={breadcrumbs}
      />
      <div className="container mx-auto px-6 mb-12">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* 1. HERO */}
      <section className="container mx-auto px-6 mb-24">
        <div className="max-w-3xl">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <span className="text-xs font-mono text-muted uppercase tracking-widest mb-6 inline-block">
              ABOUT TECH BY YUG
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-text leading-[1.08]">
              Technology.<br />
              <span className="text-muted">Built With Purpose.</span>
            </h1>
            <p className="text-xl text-text leading-relaxed mb-6 font-medium">
              Tech By Yug is an independent software and AI engineering studio that builds custom websites, business software, and automation systems.
            </p>
            <p className="text-lg text-muted leading-relaxed mb-10">
              Every project is designed around how your team works, priced clearly in INR, and backed by lifetime support at no monthly fee.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/#contact" className="px-8 py-4 bg-primary text-black font-semibold hover:bg-primary-hover transition-colors">
                Start a Project
              </Link>
              <Link to="/pricing" className="px-8 py-4 bg-surface border border-border text-text font-semibold hover:border-muted transition-colors">
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. HOW WE WORK */}
      <section className="py-20 bg-surface border-y border-border mb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-6">
            How We Work
          </h2>
          <p className="text-muted leading-relaxed mb-8">
            We keep software projects straightforward from the first call through launch and beyond:
          </p>
          <ul className="list-disc pl-5 space-y-4 text-muted leading-relaxed">
            <li>
              <strong className="text-text">Clear scoping:</strong> We map out your workflow, required features, and timeline before writing code.
            </li>
            <li>
              <strong className="text-text">Direct engineering:</strong> You work directly with the builder of your system from start to finish.
            </li>
            <li>
              <strong className="text-text">Full ownership:</strong> You own your code, domain, and data.
            </li>
            <li>
              <strong className="text-text">Lifetime support:</strong> Any project built with us receives ongoing monitoring, bug fixes, content updates, and small feature changes for free.
            </li>
          </ul>
        </div>
      </section>

      {/* 3. LEADERSHIP */}
      <section className="container mx-auto px-6 mb-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center border-t border-border pt-16">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 inline-block">
              Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-2">Yug Patel</h2>
            <p className="text-sm font-medium text-muted mb-6">Founder, CEO &amp; CTO, Tech By Yug</p>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                Yug Patel leads engineering and product delivery at Tech By Yug, working hands-on across web platforms, mobile apps, AI workflows, APIs, and databases.
              </p>
              <p>
                Recent work includes{' '}
                <Link to="/projects" className="text-text underline hover:text-primary transition-colors">
                  APIS AI
                </Link>
                , a connected operations and automation platform.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-square max-w-sm mx-auto bg-surface border border-border relative overflow-hidden group">
              <img
                src="/yug-patel.jpg"
                alt="Yug Patel, Founder, CEO & CTO of Tech By Yug"
                className={`w-full h-full object-cover object-top transition-all duration-700 ${
                  isDesktopPointer ? 'grayscale group-hover:grayscale-0' : ''
                }`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="container mx-auto px-6 text-center max-w-2xl border-t border-border pt-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-text mb-6">
          Ready to Start a Project?
        </h2>
        <p className="text-lg text-muted mb-10 leading-relaxed">
          Tell us what you need built or review our starting packages.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-black font-semibold hover:bg-primary-hover transition-colors"
          >
            Start a Project
            <ArrowRight size={18} />
          </Link>
          <Link
            to="/projects"
            className="w-full sm:w-auto px-8 py-4 bg-surface border border-border text-text font-semibold hover:border-muted transition-colors"
          >
            See Case Study
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
