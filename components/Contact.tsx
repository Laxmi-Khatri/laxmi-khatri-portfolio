'use client'
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_API_KEY;
    if (!accessKey) {
      setErrorMessage('Missing Web3Forms API key. Set NEXT_PUBLIC_WEB3FORMS_API_KEY in your .env.local file.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        access_key: accessKey,
        subject: `New message from ${formState.name || 'website visitor'}`,
        name: formState.name,
        email: formState.email,
        message: `Project Type: ${formState.projectType || 'Not specified'}\nBudget: ${formState.budget || 'Not specified'}\n\n${formState.message}`
      };

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const json = await response.json();

      if (!response.ok || json.success !== true) {
        throw new Error(json.message || 'Failed to send message.');
      }

      setIsSuccess(true);
      setFormState({ name: '', email: '', projectType: '', budget: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error: any) {
      setErrorMessage(error?.message ?? 'Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Let's Build Something <span className="text-gradient">Amazing</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-accent rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <h3 className="text-3xl font-display font-bold text-white mb-6">Get in Touch</h3>
            <p className="text-slate-400 leading-relaxed mb-12">
              Currently available for freelance projects and full-time opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              <ContactItem icon={<Mail />} title="Email" value="laxmi64khatri@gmail.com" href="mailto:laxmi64khatri@gmail.com" />
              <ContactItem icon={<Phone />} title="Phone" value="+91-9636763647" href="tel:+919636763647" />
              <ContactItem icon={<MapPin />} title="Location" value="Jaipur, India (Remote Available)" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-6 glass-card p-6 md:p-8 box-glow-hover">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="contact-label text-sm font-medium text-slate-300">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="contact-input glass-input w-full rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="contact-label text-sm font-medium text-slate-300">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="contact-input glass-input w-full rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="projectType" className="contact-label text-sm font-medium text-slate-300">Project Type</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formState.projectType}
                    onChange={handleChange}
                    className="contact-input glass-input w-full rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all appearance-none"
                  >
                    <option value="" disabled className="bg-space text-white">Select a type</option>
                    <option value="web" className="bg-space text-white">Full Stack Web App</option>
                    <option value="bot" className="bg-space text-white">Telegram Bot / Mini App</option>
                    <option value="ai" className="bg-space text-white">AI Integration</option>
                    <option value="other" className="bg-space text-white">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="budget" className="contact-label text-sm font-medium text-slate-300">Budget Range</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formState.budget}
                    onChange={handleChange}
                    className="contact-input glass-input w-full rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all appearance-none"
                  >
                    <option value="" disabled className="bg-space text-white">Select a range</option>
                    <option value="small" className="bg-space text-white">&lt;$1k</option>
                    <option value="medium" className="bg-space text-white">$1k - $5k</option>
                    <option value="large" className="bg-space text-white">$5k - $10k</option>
                    <option value="enterprise" className="bg-space text-white">$10k+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="contact-label text-sm font-medium text-slate-300">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  className="contact-input glass-input w-full rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-accent text-white font-bold hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] box-glow transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : isSuccess ? (
                  "Message Sent Successfully!"
                ) : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>
              {errorMessage && (
                <p className="text-sm text-red-400 mt-2">{errorMessage}</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon, title, value, href }: { icon: React.ReactNode; title: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-center gap-4 group">
      <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-violet group-hover:bg-violet/20 group-hover:border-violet/50 group-hover:text-white box-glow-hover transition-all">
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-medium text-slate-400 mb-1">{title}</h4>
        <p className="text-white font-medium">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="block w-fit hover:-translate-y-1 transition-transform">
      {content}
    </a>
  ) : (
    <div className="block w-fit">
      {content}
    </div>
  );
}
