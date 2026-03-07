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
    <section id="contact" className="py-20 md:py-24 lg:py-32 bg-gradient-to-b from-[#FCF9F7] via-[#FAF6F3] to-[#F9F5F1] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#2F4156] mb-4">
            Get In Touch
          </h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "5rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-[#567C8D] to-[#2F4156] mx-auto rounded-full mb-4" 
          />
          <p className="text-base md:text-lg text-[#2F4156]/70 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay: 0.2 }}
            className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-[#2F4156] mb-6">
                Contact Information
              </h3>
              <p className="text-base md:text-lg text-[#2F4156]/70 mb-8 leading-relaxed">
                Feel free to reach out through any of these channels. I'll get back to you as soon as possible!
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.href}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay: 0.3 + (index * 0.1) }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-200 hover:border-[#567C8D] hover:shadow-md transition-all duration-300 group">
                  <div className="p-3 rounded-lg bg-[#E8EDF2] text-[#567C8D] group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <info.icon className="text-2xl" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#2F4156]/60 mb-1">
                      {info.label}
                    </p>
                    <p className="text-base text-[#2F4156] font-medium break-all">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="p-8 rounded-xl bg-white border border-gray-200 shadow-sm space-y-6">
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
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-[#2F4156] text-base focus:ring-2 focus:ring-[#567C8D] focus:border-[#567C8D] transition-all duration-300 outline-none"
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
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-[#2F4156] text-base focus:ring-2 focus:ring-[#567C8D] focus:border-[#567C8D] transition-all duration-300 outline-none"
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
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-[#2F4156] text-base focus:ring-2 focus:ring-[#567C8D] focus:border-[#567C8D] transition-all duration-300 outline-none resize-none"
                    placeholder="Your message here..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white font-medium hover:shadow-xl transition-shadow duration-300"
                  suppressHydrationWarning
                >
                  <span>Send Message</span>
                  <HiPaperAirplane className="text-lg" />
                </motion.button>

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
