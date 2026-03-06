'use client';

import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { HiHeart } from 'react-icons/hi';

const socialLinks = [
  {
    name: 'LinkedIn',
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/kasinaboina-venkata-eswar-70334733a/',
    color: 'hover:text-[#567C8D]',
  },
  {
    name: 'GitHub',
    icon: FaGithub,
    href: 'https://github.com/eswars86',
    color: 'hover:text-[#2F4156]',
  },
  {
    name: 'LeetCode',
    icon: SiLeetcode,
    href: 'https://leetcode.com/u/VENKATAESWAR2006',
    color: 'hover:text-yellow-600',
  },
  {
    name: 'Email',
    icon: FaEnvelope,
    href: 'mailto:venkataeswarkasinaboina@gmail.com',
    color: 'hover:text-red-600',
  },
];

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#F5EFEB] border-t border-[#C8D9E6] text-[#2F4156]/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-[#2F4156]">Eswar</h3>
            <p className="text-sm leading-relaxed text-[#2F4156]/70">
              Building innovative solutions with modern web technologies and AI.
              Always learning, always growing.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#2F4156]">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#2F4156]/70 hover:text-[#567C8D] transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#2F4156]">Connect With Me</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-full bg-white border border-[#C8D9E6] text-[#2F4156]/70 ${social.color} hover:scale-110 transition-all duration-300`}
                  aria-label={social.name}
                >
                  <social.icon className="text-xl" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#C8D9E6]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[#2F4156]/60 flex items-center gap-2">
              Built with <HiHeart className="text-red-500 animate-pulse" /> by Eswar
            </p>
            <p className="text-sm text-[#2F4156]/60">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
