'use client';

import { motion } from 'framer-motion';
import { HiArrowRight, HiMail } from 'react-icons/hi';
import Image from 'next/image';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 pb-16 sm:pb-20 md:pb-24 overflow-hidden">
      {/* Background Gradient Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F5EFEB]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,rgba(86,124,141,0.08),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 items-center gap-8 sm:gap-12 md:gap-16"
        >
          {/* Left Content */}
          <div className="space-y-4 sm:space-y-6">
            <motion.div variants={itemVariants} className="space-y-2">
              <p className="text-[#567C8D] font-medium text-base sm:text-lg">
                Hi, I'm
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-[#2F4156] via-[#567C8D] to-[#2F4156] bg-clip-text text-transparent">
                  Kasinaboina Venkata Eswar
                </span>
              </h1>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-3 sm:space-y-4">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#2F4156]/80">
                Full Stack Developer | AI Enthusiast
              </h2>
              <p className="text-base sm:text-lg text-[#2F4156]/70 leading-relaxed">
                I build scalable web applications and AI-powered products with modern technologies.
                Passionate about creating elegant solutions to complex problems.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <a
                href="#projects"
                className="group flex items-center justify-center gap-2 px-6 sm:px-7 py-3 bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white rounded-full shadow-lg shadow-[#567C8D]/20 hover:scale-105 hover:shadow-xl transition-all duration-300 active:scale-95"
              >
                <span className="font-medium">View Projects</span>
                <HiArrowRight className="text-lg group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 px-6 sm:px-7 py-3 border border-[#567C8D] text-[#567C8D] rounded-full hover:bg-[#C8D9E6]/30 transition-all duration-300 active:scale-95"
              >
                <HiMail className="text-lg" />
                <span className="font-medium">Contact Me</span>
              </a>
            </motion.div>
          </div>

          {/* Right Content - Profile Image */}
          <motion.div
            variants={itemVariants}
            className="relative flex justify-center items-center mt-8 md:mt-0"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-72 md:h-72 lg:w-96 lg:h-96">
              {/* Animated Background Glow */}
              <div className="absolute inset-0 -z-10 blur-3xl opacity-20 bg-gradient-to-r from-[#567C8D] to-[#2F4156] rounded-full animate-pulse" />
              
              {/* Profile Image Placeholder */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl bg-gradient-to-br from-[#C8D9E6] to-[#F5EFEB] flex items-center justify-center animate-[float_6s_ease-in-out_infinite]">
                <svg
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-36 md:h-36 lg:w-48 lg:h-48 text-[#567C8D]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
