import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Cpu, Smartphone, Shield } from 'lucide-react';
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
        title="About Tech By Yug — Technology. Built With Purpose."
        description="Learn how Tech By Yug, founded by Yug Patel, designs and builds custom software, AI automation, and secure web and mobile systems for growing businesses."
        path="/about"
        breadcrumbs={breadcrumbs}
      />
      <div className="container mx-auto px-6 mb-12">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* 1. HERO */}
      <section className="container mx-auto px-6 mb-28">
        <div className="max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <span className="text-xs font-mono text-muted uppercase tracking-widest mb-6 inline-block">
              ABOUT TECH BY YUG
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-text leading-[1.08]">
              Technology.<br />
              <span className="text-muted">Built With Purpose.</span>
            </h1>
            <p className="text-xl md:text-2xl text-text leading-relaxed mb-6 font-medium max-w-3xl">
              Tech By Yug is an independent software and AI engineering studio that builds custom websites, internal tools, and automation systems for businesses.
            </p>
            <p className="text-lg text-muted leading-relaxed mb-10 max-w-2xl">
              Instead of forcing your operations into rigid templates or bloated enterprise contracts, we design software around how your team actually works—with transparent pricing and direct engineering support.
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

      {/* 2. WHY WE EXIST & HOW WE WORK */}
      <section className="py-24 bg-surface border-y border-border mb-28">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 inline-block">
                How We Work
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-6">
                Why Tech By Yug Exists
              </h2>
              <p className="text-muted leading-relaxed mb-4">
                Growing businesses often get stuck between two bad options: off-the-shelf tools that leave teams doing manual copy-paste work, or traditional agencies that charge high retainers for slow, over-engineered deliverables.
              </p>
              <p className="text-text font-medium leading-relaxed">
                We bridge that gap by pairing modern engineering and AI automation with clear scope, fast iteration, and startup-friendly pricing.
              </p>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              {[
                {
                  num: '01',
                  title: 'Problem-First Scoping',
                  desc: 'Before writing code, we map out your bottlenecks, existing tools, and success metrics so you only pay for features that move the needle.',
                },
                {
                  num: '02',
                  title: 'Security & Ownership',
                  desc: 'Every system is built with clean architecture, input validation, and data protection in mind—and you own your code, domain, and data.',
                },
                {
                  num: '03',
                  title: 'Iterative Delivery',
                  desc: 'You see working milestones early rather than waiting months for a big reveal, making it easy to refine workflows as we build.',
                },
                {
                  num: '04',
                  title: 'Practical Support',
                  desc: 'We deploy to reliable cloud infrastructure, document how everything runs, and stay available for updates as your business grows.',
                },
              ].map((step) => (
                <div key={step.num} className="bg-background border border-border p-6">
                  <span className="text-xs font-mono text-primary uppercase tracking-widest block mb-2">
                    {step.num}
                  </span>
                  <h3 className="text-lg font-semibold text-text mb-2">{step.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE CAPABILITIES */}
      <section className="container mx-auto px-6 mb-28">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-4">What We Build</h2>
          <p className="text-lg text-muted leading-relaxed">
            Each engagement focuses on practical systems that save time, reduce manual errors, or create a stronger digital presence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              icon: Cpu,
              name: 'AI & Business Automation',
              desc: 'We connect your forms, CRMs, databases, and AI models to automate repetitive tasks—such as lead qualification, document processing, customer support, and internal reporting.',
            },
            {
              icon: Code,
              name: 'Custom Software & Web Platforms',
              desc: 'Fast, responsive business websites, client portals, and internal dashboards engineered with React, TypeScript, Python, and modern APIs.',
            },
            {
              icon: Smartphone,
              name: 'Mobile Applications',
              desc: 'Cross-platform Android and iOS apps built for reliability, offline resilience, and seamless integration with your existing backend.',
            },
            {
              icon: Shield,
              name: 'Cloud, APIs & Security',
              desc: 'Structured databases, third-party payment and messaging integrations, and security-conscious architecture that protects customer data.',
            },
          ].map((area) => (
            <div
              key={area.name}
              className="bg-surface border border-border p-8 hover:border-muted transition-colors flex flex-col"
            >
              <area.icon className="text-primary mb-5" size={28} strokeWidth={1.5} />
              <h3 className="text-xl font-semibold text-text mb-3">{area.name}</h3>
              <p className="text-sm text-muted leading-relaxed">{area.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FOUNDER */}
      <section className="container mx-auto px-6 mb-28">
        <div className="grid lg:grid-cols-12 gap-12 items-center bg-surface border border-border p-8 md:p-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 inline-block">
              Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-2">Yug Patel</h2>
            <p className="text-sm font-medium text-muted mb-6">Founder, CEO &amp; CTO — Tech By Yug</p>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                When you work with Tech By Yug, you work directly with the engineer building your system—not a layer of account managers.
              </p>
              <p>
                Yug works hands-on across full-stack web engineering, AI workflows, APIs, databases, and automation, including flagship systems like{' '}
                <Link to="/projects" className="text-text underline hover:text-primary transition-colors">
                  APIS AI
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-square max-w-sm mx-auto bg-background border border-border relative overflow-hidden group">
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

      {/* 5. CTA */}
      <section className="container mx-auto px-6 text-center max-w-2xl">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-text mb-6">
          Ready to Build Something Practical?
        </h2>
        <p className="text-lg text-muted mb-10 leading-relaxed">
          Tell us what bottleneck you want to solve or review our starting packages to see what fits your timeline and budget.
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
