import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';

const NotFound = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-6 pt-36 pb-24">
      <SEO
        title="Page Not Found — Tech By Yug"
        description="The page you requested could not be found on Tech By Yug."
        path="/404"
        noindex
      />
      <div className="max-w-lg w-full text-center">
        <p className="text-xs font-mono uppercase tracking-widest text-primary mb-4">Error 404</p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-text mb-6">Page Not Found</h1>
        <p className="text-muted leading-relaxed mb-10">
          The page you are looking for does not exist or may have moved. Explore our work, pricing, or start a conversation below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-black text-sm font-semibold hover:bg-primary-hover transition-colors rounded-full"
          >
            Back to Home
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/projects"
            className="px-6 py-3 bg-surface border border-border text-text text-sm font-medium hover:border-muted transition-colors rounded-full"
          >
            View Projects
          </Link>
          <Link
            to="/pricing"
            className="px-6 py-3 bg-surface border border-border text-text text-sm font-medium hover:border-muted transition-colors rounded-full"
          >
            Pricing
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
