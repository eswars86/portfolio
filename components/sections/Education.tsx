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
    <section id="education" className="py-20 md:py-24 lg:py-32 bg-gradient-to-b from-white via-[#FDFDFD] to-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#2F4156] mb-4">
            Education
          </h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "5rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-[#567C8D] to-[#2F4156] mx-auto rounded-full" 
          />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay: index * 0.15 }}
              className="relative"
            >
              {/* Timeline indicator */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#567C8D] to-[#C8D9E6] hidden md:block ml-6" />
              <div className="absolute left-0 top-8 w-4 h-4 rounded-full bg-[#567C8D] border-4 border-white hidden md:block ml-4" />

              {/* Content Card */}
              <div className="md:ml-16 mb-8">
                <div className="group p-8 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
                  {/* Year Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8EDF2] text-[#2F4156] text-sm font-medium border border-gray-200">
                      <HiCalendar className="text-base flex-shrink-0" />
                      {edu.year}
                    </span>
                  </div>

                  {/* Degree & Institution */}
                  <div className="mb-4">
                    <h3 className="text-2xl font-semibold text-[#2F4156] mb-2 flex items-start gap-3">
                      <HiAcademicCap className="text-3xl text-[#567C8D] flex-shrink-0 mt-1" />
                      <span className="leading-tight">{edu.degree}</span>
                    </h3>
                    <p className="text-lg font-medium text-[#567C8D] ml-0 md:ml-12">
                      {edu.institution}
                    </p>
                    <div className="flex items-center gap-2 text-[#2F4156]/60 ml-0 md:ml-12 mt-1">
                      <HiLocationMarker className="text-base flex-shrink-0" />
                      <span className="text-sm">{edu.location}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-base md:text-lg text-[#2F4156]/70 mb-4 ml-0 md:ml-12 leading-relaxed">
                    {edu.description}
                  </p>

                  {/* Highlights */}
                  <div className="ml-0 md:ml-12 space-y-2">
                    {edu.highlights.map((highlight, hIndex) => (
                      <div key={hIndex} className="flex items-start gap-3">
                        <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#567C8D] flex-shrink-0" />
                        <p className="text-sm text-[#2F4156]/70">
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
