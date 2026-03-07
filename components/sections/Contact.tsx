'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker, HiPaperAirplane } from 'react-icons/hi';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: HiMail,
      label: 'Email',
      value: 'venkataeswarkasinaboina@gmail.com',
      href: 'mailto:venkataeswarkasinaboina@gmail.com',
    },
    {
      icon: HiPhone,
      label: 'Phone',
      value: '+91 9908027917',
      href: 'tel:+919908027917',
    },
    {
      icon: HiLocationMarker,
      label: 'Location',
      value: 'Nandyal, Andhra Pradesh',
      href: '#',
    },
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2F4156] mb-4">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#567C8D] to-[#2F4156] mx-auto rounded-full mb-4" />
          <p className="text-sm sm:text-base text-[#2F4156]/70 max-w-2xl mx-auto px-4">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#2F4156] mb-4 sm:mb-6">
                Contact Information
              </h3>
              <p className="text-sm sm:text-base text-[#2F4156]/70 mb-6 sm:mb-8 leading-relaxed">
                Feel free to reach out through any of these channels. I'll get back to you as soon as possible!
              </p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start gap-3 sm:gap-4 p-4 rounded-xl bg-white border border-[#C8D9E6] hover:border-[#567C8D] hover:shadow-md transition-all duration-300 group"
                >
                  <div className="p-2.5 sm:p-3 rounded-lg bg-[#C8D9E6]/40 text-[#567C8D] group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <info.icon className="text-xl sm:text-2xl" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-[#2F4156]/60 mb-1">
                      {info.label}
                    </p>
                    <p className="text-sm sm:text-base text-[#2F4156] font-medium break-all">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-[#C8D9E6] shadow-xl space-y-5 sm:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#2F4156] mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#C8D9E6] bg-white text-[#2F4156] text-sm sm:text-base focus:ring-2 focus:ring-[#567C8D] focus:border-[#567C8D] transition-all duration-300 outline-none"
                    placeholder="John Doe"
                    suppressHydrationWarning
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#2F4156] mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#C8D9E6] bg-white text-[#2F4156] text-sm sm:text-base focus:ring-2 focus:ring-[#567C8D] focus:border-[#567C8D] transition-all duration-300 outline-none"
                    placeholder="john@example.com"
                    suppressHydrationWarning
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#2F4156] mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-[#C8D9E6] bg-white text-[#2F4156] text-sm sm:text-base focus:ring-2 focus:ring-[#567C8D] focus:border-[#567C8D] transition-all duration-300 outline-none resize-none"
                    placeholder="Your message here..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white font-medium hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all duration-300"
                  suppressHydrationWarning
                >
                  <span>Send Message</span>
                  <HiPaperAirplane className="text-lg" />
                </button>

                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-green-600 font-medium text-sm sm:text-base"
                  >
                    Message sent successfully! I'll get back to you soon.
                  </motion.p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
