import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { legalConfig } from '../data/legal';

const WHATSAPP_NUMBER = '919274277177';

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
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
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

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hi Yug, I'd like to discuss a project.`,
      '',
      `*Name:* ${formData.name.trim()}`,
      `*Email:* ${formData.email.trim()}`,
      formData.phone.trim() ? `*Phone:* ${formData.phone.trim()}` : null,
      formData.company.trim() ? `*Company:* ${formData.company.trim()}` : null,
      `*Service:* ${formData.service}`,
      formData.budget ? `*Budget:* ${formData.budget}` : null,
      '',
      `*Project Details:*`,
      formData.description.trim(),
    ].filter((line): line is string => line !== null);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData._gotcha) {
      setSubmitted(true);
      return;
    }

    if (!validate()) return;

    const url = buildWhatsAppUrl();
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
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
            <p className="text-lg text-muted leading-relaxed max-w-md mb-8">
              Tell us what you're trying to build, automate or improve. Your details will open directly in WhatsApp so we can reply right away.
            </p>
            <div className="flex flex-col gap-3 text-sm text-muted">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-text hover:text-primary transition-colors w-fit"
              >
                <MessageSquare size={16} />
                WhatsApp: +91 92742 77177
              </a>
              <a
                href={`mailto:${legalConfig.contactEmail}`}
                className="hover:text-text transition-colors w-fit"
              >
                Email: {legalConfig.contactEmail}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 lg:col-start-7"
          >
            {submitted ? (
              <div className="p-8 border border-border bg-background space-y-6" role="status" aria-live="polite">
                <h3 className="text-2xl font-semibold">Opening WhatsApp</h3>
                <p className="text-muted leading-relaxed">
                  Your project inquiry has been formatted for WhatsApp. If WhatsApp didn't open automatically, click below to send your message.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-black text-sm font-semibold rounded-full hover:bg-primary-hover transition-colors"
                    >
                      Open WhatsApp
                      <ArrowRight size={16} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 bg-surface border border-border text-text text-sm font-medium rounded-full hover:border-muted transition-colors"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
                {...({
                  toolname: 'submit_project_inquiry',
                  tooldescription:
                    'Submit a project inquiry to Tech By Yug for websites, custom software, mobile apps, or AI automation.',
                } as Record<string, string>)}
              >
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
                      placeholder="Your name"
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
                      placeholder="you@company.com"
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
                      placeholder="+91 98765 43210"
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
                      placeholder="Your company"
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
                    <option value="" disabled>Select a budget range (INR)</option>
                    <option value="Under ₹5,000">Under ₹5,000</option>
                    <option value="₹5,000 to ₹12,000">₹5,000 to ₹12,000</option>
                    <option value="₹12,000 to ₹20,000">₹12,000 to ₹20,000</option>
                    <option value="₹20,000 to ₹25,000">₹20,000 to ₹25,000</option>
                  </select>
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    className="group flex items-center gap-3 text-lg font-medium text-text hover:text-muted transition-[color,transform] duration-150 active:scale-[0.98] mb-4"
                  >
                    Continue on WhatsApp
                    <span className="p-3 rounded-full bg-primary text-black group-hover:scale-105 group-active:scale-95 transition-transform duration-150">
                      <ArrowRight size={18} />
                    </span>
                  </button>
                  <p className="text-xs text-muted/70">
                    Clicking above opens WhatsApp with your message pre-filled. View our <Link to="/privacy" className="text-muted hover:text-text underline transition-colors">Privacy Policy</Link>.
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
