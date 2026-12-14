import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { pricingData } from '../data/pricing';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Pricing', path: '/pricing' },
];

const WHATSAPP_BASE = 'https://wa.me/919274277177';

const mainPackageRows = [
  {
    feature: 'Pages & Design',
    starter: '3–5 responsive pages, custom UI',
    growth: '6–12 pages, custom design system',
    custom: 'Custom web or mobile architecture',
  },
  {
    feature: 'Database & Admin',
    starter: 'Contact/enquiry form',
    growth: 'Database + admin/content management',
    custom: 'Custom backend, database & user roles',
  },
  {
    feature: 'Integrations & AI',
    starter: 'WhatsApp, Google Maps & social links',
    growth: 'APIs, booking, notifications & basic automation',
    custom: 'AI integration, payments & advanced APIs',
  },
  {
    feature: 'Visibility & Data',
    starter: 'Basic SEO setup',
    growth: 'Analytics, lead capture & basic dashboard',
    custom: 'Custom dashboards & cloud deployment',
  },
  {
    feature: 'Post-Launch Support',
    starter: '7 days support',
    growth: '30 days support',
    custom: 'Tailored SLA & ongoing maintenance',
  },
];

const maintenanceRows = [
  { feature: 'Bug fixes & minor updates', care: 'Included', business: 'Included', dedicated: 'Included' },
  { feature: 'Monitoring', care: 'Basic monitoring', business: 'Performance monitoring', dedicated: 'Infrastructure monitoring' },
  { feature: 'Content updates & backups', care: '—', business: 'Included', dedicated: 'Included' },
  { feature: 'Small feature changes', care: '—', business: 'Included', dedicated: 'Continuous improvements' },
  { feature: 'Technical support', care: 'Basic support', business: 'Priority support', dedicated: 'Priority response & advanced support' },
];

const specializedServices = [
  ...pricingData.aiServices,
  {
    name: pricingData.mobile.title,
    price: pricingData.mobile.price,
    description: pricingData.mobile.description,
  },
];

const Pricing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-background min-h-screen pt-32 pb-20">
      <SEO
        title="Pricing — Tech By Yug"
        description="Transparent starting packages and comparison tables for custom websites, web applications, AI automation, mobile apps, and ongoing maintenance."
        path="/pricing"
        breadcrumbs={breadcrumbs}
      />
      <div className="container mx-auto px-6 mb-12">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* 1. PRICING HERO */}
      <section className="container mx-auto px-6 mb-20 text-center max-w-3xl">
        <span className="text-xs font-mono text-primary border border-border bg-surface px-3 py-1 uppercase tracking-widest mb-6 inline-block">
          Premium technology. Startup-friendly pricing.
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter mb-6 text-text">
          Simple Pricing. <br />
          <span className="text-muted">Serious Technology.</span>
        </h1>
        <p className="text-lg md:text-xl text-muted leading-relaxed mb-4">
          Powerful digital solutions without the traditional agency price tag.
        </p>
        <p className="text-sm text-muted/70">
          * All prices are starting prices in INR and may vary based on scope, complexity, integrations, and timeline.
        </p>
      </section>

      {/* 2. MAIN PACKAGES COMPARISON TABLE */}
      <section className="container mx-auto px-6 mb-24">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-text mb-2">Project Packages</h2>
          <p className="text-sm md:text-base text-muted">Compare starting packages side by side.</p>
        </div>

        <div className="overflow-x-auto border border-border bg-surface">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background/60">
                <th scope="col" className="p-4 md:p-5 text-xs font-mono uppercase tracking-wider text-muted w-1/4">
                  Package
                </th>
                {pricingData.mainPackages.map((pkg) => (
                  <th key={pkg.name} scope="col" className="p-4 md:p-5 w-1/4 align-top">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg font-bold text-text">{pkg.name}</span>
                      {pkg.isPopular && (
                        <span className="text-[10px] font-mono uppercase tracking-wider bg-primary text-black px-2 py-0.5 font-semibold">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-normal text-muted leading-relaxed">{pkg.description}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              <tr className="bg-background/30">
                <th scope="row" className="p-4 md:p-5 font-medium text-muted">
                  Starting Price
                </th>
                {pricingData.mainPackages.map((pkg) => (
                  <td key={pkg.name} className="p-4 md:p-5">
                    <div className="text-xl md:text-2xl font-bold tracking-tight text-text tabular-nums">
                      {pkg.price.replace('+ maintenance', '+')}
                    </div>
                    {pkg.price.includes('maintenance') && (
                      <div className="text-xs text-muted mt-0.5">+ optional maintenance</div>
                    )}
                  </td>
                ))}
              </tr>

              {mainPackageRows.map((row) => (
                <tr key={row.feature} className="hover:bg-background/20 transition-colors">
                  <th scope="row" className="p-4 md:p-5 font-medium text-text align-top">
                    {row.feature}
                  </th>
                  <td className="p-4 md:p-5 text-muted align-top">{row.starter}</td>
                  <td className="p-4 md:p-5 text-text align-top">{row.growth}</td>
                  <td className="p-4 md:p-5 text-muted align-top">{row.custom}</td>
                </tr>
              ))}

              <tr className="bg-background/40">
                <th scope="row" className="p-4 md:p-5 font-medium text-muted">
                  Get Started
                </th>
                {pricingData.mainPackages.map((pkg) => (
                  <td key={pkg.name} className="p-4 md:p-5">
                    <a
                      href={`${WHATSAPP_BASE}?text=${encodeURIComponent(`Hi! I am interested in the ${pkg.name} package.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center px-4 py-2.5 text-xs md:text-sm font-semibold transition-colors whitespace-nowrap ${
                        pkg.isPopular
                          ? 'bg-primary text-black hover:bg-primary-hover'
                          : 'bg-background border border-border text-text hover:border-muted'
                      }`}
                    >
                      {pkg.ctaText}
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted/70">
          * Custom package scope and final pricing are determined after requirements discovery.
        </p>
      </section>

      {/* 3. AI, AUTOMATION & MOBILE TABLE */}
      <section className="container mx-auto px-6 mb-24">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-text mb-2">
            AI, Automation &amp; Mobile Development
          </h2>
          <p className="text-sm md:text-base text-muted">
            Add intelligence, workflow automation, or cross-platform mobile apps to your business.
          </p>
        </div>

        <div className="overflow-x-auto border border-border bg-surface">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background/60 text-xs font-mono uppercase tracking-wider text-muted">
                <th scope="col" className="p-4 md:p-5">Service</th>
                <th scope="col" className="p-4 md:p-5">Starting Price</th>
                <th scope="col" className="p-4 md:p-5">Description</th>
                <th scope="col" className="p-4 md:p-5 text-right">Inquiry</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {specializedServices.map((service) => (
                <tr key={service.name} className="hover:bg-background/20 transition-colors">
                  <th scope="row" className="p-4 md:p-5 font-semibold text-text whitespace-nowrap align-top">
                    {service.name}
                  </th>
                  <td className="p-4 md:p-5 text-text font-bold tabular-nums whitespace-nowrap align-top">
                    {service.price.replace('+ maintenance', '+')}
                    <span className="block text-xs font-normal text-muted">+ optional maintenance</span>
                  </td>
                  <td className="p-4 md:p-5 text-muted leading-relaxed align-top">
                    {service.description}
                  </td>
                  <td className="p-4 md:p-5 text-right align-top">
                    <a
                      href={`${WHATSAPP_BASE}?text=${encodeURIComponent(`Hi! I am interested in ${service.name}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 bg-background border border-border text-xs font-semibold text-text hover:border-muted transition-colors whitespace-nowrap"
                    >
                      Inquire
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted/70">
          * AI API usage, infrastructure, and third-party service charges are billed separately unless explicitly included in the quotation. Complex mobile apps are quoted based on features and integrations.
        </p>
      </section>

      {/* 4. KEEP IT RUNNING — MAINTENANCE COMPARISON TABLE */}
      <section className="container mx-auto px-6 mb-24 border-t border-border pt-20">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-2">Keep It Running.</h2>
          <p className="text-base md:text-lg text-muted">Optional ongoing support after your project launches.</p>
        </div>

        <div className="overflow-x-auto border border-border bg-surface">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background/60">
                <th scope="col" className="p-4 md:p-5 text-xs font-mono uppercase tracking-wider text-muted w-1/3">
                  Support Plan
                </th>
                {pricingData.maintenance.map((plan) => (
                  <th key={plan.name} scope="col" className="p-4 md:p-5 align-top">
                    <div className="text-sm font-mono uppercase tracking-widest text-text mb-1">
                      {plan.name}
                    </div>
                    <div className="text-lg md:text-xl font-bold text-primary tabular-nums whitespace-nowrap">
                      {plan.price}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {maintenanceRows.map((row) => (
                <tr key={row.feature} className="hover:bg-background/20 transition-colors">
                  <th scope="row" className="p-4 md:p-5 font-medium text-text">
                    {row.feature}
                  </th>
                  <td className="p-4 md:p-5 text-muted">{row.care}</td>
                  <td className="p-4 md:p-5 text-muted">{row.business}</td>
                  <td className="p-4 md:p-5 text-text">{row.dedicated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted/70">
          * Monthly plans are optional unless included in a project agreement.
        </p>
      </section>

      {/* 5. PROCESS & THIRD-PARTY EXCLUSIONS */}
      <section className="container mx-auto px-6 mb-20">
        <div className="grid lg:grid-cols-2 gap-12 border-t border-border pt-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-text mb-4">Need Something Different?</h2>
            <p className="text-muted mb-6 leading-relaxed">
              Tell us what you're trying to build. We'll understand the requirement, define the scope, and provide a custom quotation.
            </p>

            <ul className="space-y-4 mb-8 text-sm">
              {pricingData.process.map((step) => (
                <li key={step.step} className="flex gap-3">
                  <span className="text-primary font-mono">{step.step}.</span>
                  <div>
                    <span className="font-semibold text-text">{step.name}: </span>
                    <span className="text-muted">{step.desc}</span>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              to="/#contact"
              className="inline-flex py-3.5 px-7 bg-primary text-black font-semibold text-sm hover:bg-primary-hover transition-colors"
            >
              Start a Project
            </Link>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-text mb-4">What's not included by default?</h2>
            <p className="text-muted mb-6 leading-relaxed">
              Unless specifically included in the quotation, the following third-party items may be billed separately:
            </p>

            <ul className="list-disc pl-5 grid sm:grid-cols-2 gap-y-2.5 gap-x-8 mb-6 text-sm text-muted">
              {pricingData.thirdPartyNotIncluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="text-sm text-muted border-l-2 border-primary pl-4">
              We will clearly identify third-party and recurring costs before development begins.
            </p>
          </div>
        </div>
      </section>

      {/* 6. DISCLAIMER */}
      <section className="container mx-auto px-6 border-t border-border pt-10">
        <p className="text-xs text-muted/60 leading-relaxed max-w-4xl">
          All prices displayed are starting prices in INR. Final pricing depends on project scope, technical complexity, integrations, content requirements, third-party services, and delivery timeline. Taxes, domain, hosting, and third-party service charges may apply separately where applicable.
        </p>
      </section>
    </div>
  );
};

export default Pricing;
