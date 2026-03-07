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
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section id="home" className="relative bg-gradient-to-b from-[#F0F4F8] via-[#FCFCFC] to-[#FAF6F3] pt-24 pb-24 md:pt-28 md:pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 items-center gap-12 lg:gap-16"
        >
          {/* Left Content */}
          <div className="space-y-6 text-center md:text-left">
            <motion.div variants={itemVariants} className="space-y-3">
              <p className="text-[#567C8D] font-medium text-base md:text-lg">
                Hi, I'm
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-[#2F4156] via-[#567C8D] to-[#2F4156] bg-clip-text text-transparent">
                  Kasinaboina Venkata Eswar
                </span>
              </h1>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#2F4156]">
                Full Stack Developer | AI Enthusiast
              </h2>
              <p className="text-base md:text-lg text-[#2F4156]/70 leading-relaxed max-w-xl mx-auto md:mx-0">
                I build scalable web applications and AI-powered products with modern technologies.
                Passionate about creating elegant solutions to complex problems.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-4 justify-center md:justify-start">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
                className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <span className="font-medium">View Projects</span>
                <HiArrowRight className="text-lg group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-[#567C8D] text-[#567C8D] rounded-lg hover:bg-[#567C8D] hover:text-white transition-all duration-300"
              >
                <HiMail className="text-lg" />
                <span className="font-medium">Contact Me</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Content - Profile Image */}
          <motion.div
            variants={itemVariants}
            animate={{ y: [0, -10, 0] }}
            transition={{ 
              y: { 
                duration: 3, 
                repeat: Infinity, 
                ease: "easeInOut" 
              } 
            }}
            className="relative flex justify-center md:justify-end items-center mt-8 md:mt-0"
          >
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80">
              
              {/* Profile Image Placeholder */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg bg-gradient-to-br from-[#C8D9E6] to-[#F5EFEB] flex items-center justify-center">
                <svg
                  className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 text-[#567C8D]"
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
