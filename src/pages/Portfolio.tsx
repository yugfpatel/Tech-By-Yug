import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProjectHero } from '../components/portfolio/ProjectHero';
import { ProjectCard } from '../components/portfolio/ProjectCard';
import { CaseStudy } from '../components/portfolio/CaseStudy';
import { projects } from '../data/projects';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
];

const Portfolio = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const flagshipProject = projects[0];

  return (
    <>
      <SEO
        title="Projects & Case Studies | APIS AI | Tech By Yug"
        description="Explore real work by Tech By Yug in Surat, Gujarat, including APIS AI, an AI-powered business automation and connected operations platform."
        path="/projects"
        breadcrumbs={breadcrumbs}
      />
      <div className="container mx-auto px-6 pt-32 -mb-24 relative z-10">
        <Breadcrumbs items={breadcrumbs} />
      </div>
      <ProjectHero />
      <ProjectCard project={flagshipProject} />
      <CaseStudy project={flagshipProject} />

      <section className="py-32 border-t border-border bg-surface">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
              Have a Custom System in Mind?
            </h2>
            <p className="text-xl text-muted mb-10 leading-relaxed">
              We build tailored AI workflows, business software, web platforms, and mobile applications scoped to your exact operational goals.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-black text-sm font-semibold rounded-full hover:bg-primary-hover transition-colors"
              >
                Start a Project
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/pricing"
                className="px-7 py-3.5 bg-background border border-border text-text text-sm font-medium rounded-full hover:border-muted transition-colors"
              >
                View Pricing
              </Link>
              <Link
                to="/about"
                className="px-7 py-3.5 bg-background border border-border text-text text-sm font-medium rounded-full hover:border-muted transition-colors"
              >
                About Tech By Yug
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Portfolio;
