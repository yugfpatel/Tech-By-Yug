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
        title="About Tech By Yug | AI Automation and Software Agency in Surat"
        description="Tech By Yug is a Surat-based technology agency led by Founder, CEO & CTO Yug Patel and Co-Founder & CFO Kavi Patel, delivering websites, software, and AI automation within a week with lifetime support."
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
              SURAT, GUJARAT
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-text leading-[1.08]">
              Technology.<br />
              <span className="text-muted">Delivered Fast.</span>
            </h1>
            <p className="text-xl text-text leading-relaxed mb-6 font-medium">
              Tech By Yug is a technology agency based in Surat, Gujarat. We provide AI automation, software development, web development, websites, and custom AI solutions for businesses.
            </p>
            <p className="text-lg text-muted leading-relaxed mb-10">
              Our team delivers client projects within a week and provides lifetime support on everything we build, including updates, monitoring, and small feature changes at no monthly fee.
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

      {/* 2. OUR TEAM & DEPARTMENTS */}
      <section className="py-20 bg-surface border-y border-border mb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-4">
            How Our Team Works
          </h2>
          <p className="text-muted leading-relaxed mb-10">
            Tech By Yug operates with dedicated departments working together on every client project so nothing gets delayed or overlooked:
          </p>
          <ul className="list-disc pl-5 space-y-4 text-muted leading-relaxed">
            <li>
              <strong className="text-text">Technology Department:</strong> Handles software engineering, websites, web applications, AI automation, databases, and integrations.
            </li>
            <li>
              <strong className="text-text">Execution Department:</strong> Manages scoping, testing, deployment, 1-week delivery timelines, and ongoing lifetime support.
            </li>
            <li>
              <strong className="text-text">Finance Department:</strong> Handles clear INR pricing, proposals, billing, and transparent project estimates.
            </li>
          </ul>
        </div>
      </section>

      {/* 3. OUR PROMISE */}
      <section className="container mx-auto px-6 mb-24 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-6">
          One-Week Delivery and Lifetime Support
        </h2>
        <p className="text-muted leading-relaxed mb-6">
          Most businesses need their software or website live quickly, and they need someone reliable to maintain it afterward. We deliver standard client projects within a week and stay with you for the long run.
        </p>
        <ul className="list-disc pl-5 space-y-3 text-muted leading-relaxed">
          <li>Monitoring and bug fixes included for life</li>
          <li>Content updates whenever your business grows or changes</li>
          <li>Small feature changes handled without monthly retainer fees</li>
          <li>Full ownership of your code, domain, and data</li>
        </ul>
      </section>

      {/* 4. LEADERSHIP */}
      <section className="container mx-auto px-6 mb-24">
        <div className="border-t border-border pt-16 space-y-16">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 inline-block">
                Leadership
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-2">Yug Patel</h2>
              <p className="text-sm font-medium text-muted mb-6">Founder, CEO &amp; CTO, Tech By Yug</p>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Yug Patel leads Tech By Yug as Founder, CEO, and CTO from Surat, Gujarat, overseeing engineering, client delivery, and product architecture across web, software, and AI systems.
                </p>
                <p>
                  Explore our flagship system{' '}
                  <Link to="/projects" className="text-text underline hover:text-primary transition-colors">
                    APIS AI
                  </Link>{' '}
                  to see how we combine AI, automation, and connected software.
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

          <div className="grid lg:grid-cols-12 gap-12 items-center border-t border-border pt-16">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono text-primary uppercase tracking-widest mb-4 inline-block">
                Leadership
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-2">Kavi Patel</h2>
              <p className="text-sm font-medium text-muted mb-6">Co-Founder &amp; CFO, Tech By Yug</p>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Based in Bardoli, Gujarat, Kavi Patel is studying AIML (Artificial Intelligence &amp; Machine Learning) and serves as Co-Founder and CFO of Tech By Yug.
                </p>
                <p>
                  He leads the Finance Department—overseeing transparent INR pricing, proposals, and billing—while contributing his AIML background to our AI automation initiatives.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-square max-w-sm mx-auto bg-surface border border-border relative overflow-hidden group">
                <img
                  src="/kavi-patel.jpg"
                  alt="Kavi Patel, Co-Founder & CFO of Tech By Yug"
                  className={`w-full h-full object-cover object-top transition-all duration-700 ${
                    isDesktopPointer ? 'grayscale group-hover:grayscale-0' : ''
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="container mx-auto px-6 text-center max-w-2xl border-t border-border pt-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-text mb-6">
          Ready to Start a Project?
        </h2>
        <p className="text-lg text-muted mb-10 leading-relaxed">
          Tell us what you need built or review our starting packages in INR.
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
