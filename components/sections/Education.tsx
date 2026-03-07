'use client';

import { motion } from 'framer-motion';
import { HiAcademicCap, HiCalendar, HiLocationMarker } from 'react-icons/hi';

const education = [
  {
    degree: 'Software Product Engineering',
    institution: 'The Apollo University',
    location: 'Chittoor, Andhra Pradesh',
    year: '2024 - 2028',
    description: 'Pursuing a comprehensive degree focused on software engineering, product development, and modern technologies.',
    highlights: [
      'Core subjects: Data Structures, Algorithms, Web Development',
      'Focus on AI/ML and Cloud Computing',
      'Active participant in coding competitions',
    ],
  },
];

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-20 md:py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2F4156] mb-4">
            Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#567C8D] to-[#2F4156] mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Timeline indicator */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#567C8D] to-[#C8D9E6] hidden md:block ml-6" />
              <div className="absolute left-0 top-8 w-4 h-4 rounded-full bg-[#567C8D] border-4 border-white hidden md:block ml-4" />

              {/* Content Card */}
              <div className="md:ml-16 mb-8">
                <div className="group p-6 sm:p-8 rounded-2xl bg-white border border-[#C8D9E6] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {/* Year Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 rounded-full bg-[#C8D9E6]/40 text-[#2F4156] text-xs sm:text-sm font-medium">
                      <HiCalendar className="text-sm sm:text-base flex-shrink-0" />
                      {edu.year}
                    </span>
                  </div>

                  {/* Degree & Institution */}
                  <div className="mb-4">
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#2F4156] mb-2 flex items-start gap-3">
                      <HiAcademicCap className="text-2xl sm:text-3xl text-[#567C8D] flex-shrink-0 mt-1" />
                      <span className="leading-tight">{edu.degree}</span>
                    </h3>
                    <p className="text-base sm:text-lg font-medium text-[#567C8D] ml-0 sm:ml-12">
                      {edu.institution}
                    </p>
                    <div className="flex items-center gap-2 text-[#2F4156]/60 ml-0 sm:ml-12 mt-1">
                      <HiLocationMarker className="text-sm sm:text-base flex-shrink-0" />
                      <span className="text-xs sm:text-sm">{edu.location}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-[#2F4156]/70 mb-4 ml-0 sm:ml-12 leading-relaxed">
                    {edu.description}
                  </p>

                  {/* Highlights */}
                  <div className="ml-0 sm:ml-12 space-y-2">
                    {edu.highlights.map((highlight, hIndex) => (
                      <div key={hIndex} className="flex items-start gap-3">
                        <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#567C8D] flex-shrink-0" />
                        <p className="text-xs sm:text-sm text-[#2F4156]/70">
                          {highlight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
