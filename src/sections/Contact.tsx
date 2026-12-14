import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { legalConfig } from '../data/legal';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    description: '',
    budget: '',
    _gotcha: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const description = formData.description.trim();

    if (!name) {
      newErrors.name = 'Please enter your name.';
    } else if (name.length > 100) {
      newErrors.name = 'Name must be 100 characters or fewer.';
    }

    if (!email) {
      newErrors.email = 'Please enter your email address.';
    } else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.service) {
      newErrors.service = 'Please select a service.';
    }

    if (!description) {
      newErrors.description = 'Please describe your project.';
    } else if (description.length < 10) {
      newErrors.description = 'Please provide at least a few words about your project.';
    } else if (description.length > 3000) {
      newErrors.description = 'Description must be 3,000 characters or fewer.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Honeypot check: silently succeed for automated bots
    if (formData._gotcha) {
      setSubmitted(true);
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company: formData.company.trim(),
        service: formData.service,
        description: formData.description.trim(),
        budget: formData.budget,
      };

      const response = await fetch('https://formspree.io/f/mljdjgng', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        setSubmitError(
          `We couldn't submit your inquiry right now. Please try again or email us directly at ${legalConfig.contactEmail}.`
        );
      }
    } catch {
      setSubmitError(
        `Network error while sending your inquiry. Please check your connection or email ${legalConfig.contactEmail}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 bg-surface border-t border-border relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-8 leading-[1.1]">
              Have a Problem <br/>
              <span className="text-muted">Worth Solving?</span>
            </h2>
            <p className="text-lg text-muted leading-relaxed max-w-md">
              Tell us what you're trying to build, automate or improve. Let's turn the idea into technology that works.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 lg:col-start-7"
          >
            {submitted ? (
              <div className="p-8 border border-border bg-background" role="status" aria-live="polite">
                <h3 className="text-2xl font-semibold mb-4">Request Received</h3>
                <p className="text-muted">Thank you for reaching out. A member of our team will review your project details and get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Honeypot field for spam protection */}
                <input
                  type="text"
                  name="_gotcha"
                  value={formData._gotcha}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      maxLength={100}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full bg-background border-b ${errors.name ? 'border-red-500' : 'border-border'} px-0 py-3 text-base text-text focus:outline-none focus:border-text transition-colors`}
                      placeholder="John Doe"
                    />
                    {errors.name && <p id="name-error" className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      maxLength={254}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full bg-background border-b ${errors.email ? 'border-red-500' : 'border-border'} px-0 py-3 text-base text-text focus:outline-none focus:border-text transition-colors`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p id="email-error" className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-muted mb-2">Phone (optional)</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      autoComplete="tel"
                      maxLength={30}
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-background border-b border-border px-0 py-3 text-base text-text focus:outline-none focus:border-text transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-muted mb-2">Company (optional)</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      autoComplete="organization"
                      maxLength={120}
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-background border-b border-border px-0 py-3 text-base text-text focus:outline-none focus:border-text transition-colors"
                      placeholder="Company Name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-muted mb-2">Service *</label>
                  <select
                    id="service"
                    name="service"
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'service-error' : undefined}
                    value={formData.service}
                    onChange={handleChange}
                    className={`w-full bg-background border-b ${errors.service ? 'border-red-500' : 'border-border'} px-0 py-3 text-base text-text focus:outline-none focus:border-text transition-colors appearance-none rounded-none cursor-pointer`}
                  >
                    <option value="" disabled>Select a service</option>
                    <option value="AI & Automation">AI & Automation</option>
                    <option value="Software Development">Software Development</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Mobile App">Mobile App</option>
                    <option value="IT Solutions">IT Solutions</option>
                    <option value="Business Automation">Business Automation</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.service && <p id="service-error" className="mt-1.5 text-xs text-red-400">{errors.service}</p>}
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-muted mb-2">Project Description *</label>
                  <textarea
                    id="description"
                    name="description"
                    maxLength={3000}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'description-error' : undefined}
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full bg-background border-b ${errors.description ? 'border-red-500' : 'border-border'} px-0 py-3 text-base text-text focus:outline-none focus:border-text transition-colors resize-none`}
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                  {errors.description && <p id="description-error" className="mt-1.5 text-xs text-red-400">{errors.description}</p>}
                </div>

                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-muted mb-2">Budget Range (optional)</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full bg-background border-b border-border px-0 py-3 text-base text-text focus:outline-none focus:border-text transition-colors appearance-none rounded-none cursor-pointer"
                  >
                    <option value="" disabled>Select a budget range</option>
                    <option value="< $5k">Less than $5,000</option>
                    <option value="$5k - $10k">$5,000 - $10,000</option>
                    <option value="$10k - $25k">$10,000 - $25,000</option>
                    <option value="$25k+">$25,000+</option>
                  </select>
                </div>

                {submitError && (
                  <div role="alert" className="p-4 border border-red-500/50 bg-red-500/10 text-sm text-red-300">
                    {submitError}
                  </div>
                )}

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex items-center gap-3 text-lg font-medium text-text hover:text-muted disabled:opacity-60 disabled:cursor-not-allowed transition-[color,transform] duration-150 active:scale-[0.98] mb-4"
                  >
                    {isSubmitting ? 'Sending Inquiry...' : 'Send Project Inquiry'}
                    <span className="p-3 rounded-full bg-primary text-black group-hover:scale-105 group-active:scale-95 transition-transform duration-150">
                      <ArrowRight size={18} />
                    </span>
                  </button>
                  <p className="text-xs text-muted/70">
                    By submitting this form, you acknowledge that the information you provide will be processed to respond to your inquiry in accordance with our <Link to="/privacy" className="text-muted hover:text-text underline transition-colors">Privacy Policy</Link>.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
