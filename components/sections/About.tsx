'use client';

import { motion } from 'framer-motion';
import { HiCode, HiDeviceTablet, HiServer, HiDatabase, HiLightningBolt, HiUserGroup } from 'react-icons/hi';

const skills = [
  {
    category: 'Frontend Development',
    icon: HiDeviceTablet,
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend Development',
    icon: HiServer,
    technologies: ['Node.js', 'Express', 'Django', 'REST APIs', 'GraphQL'],
  },
  {
    category: 'Database',
    icon: HiDatabase,
    technologies: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
  },
  {
    category: 'Programming Languages',
    icon: HiCode,
    technologies: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'AI & ML',
    icon: HiLightningBolt,
    technologies: ['TensorFlow', 'PyTorch', 'scikit-learn', 'NLP', 'Computer Vision'],
  },
  {
    category: 'Soft Skills',
    icon: HiUserGroup,
    technologies: ['Problem Solving', 'Team Leadership', 'Communication', 'Agile'],
  },
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="about" className="py-16 sm:py-20 md:py-24 bg-[#F5EFEB] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2F4156] mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#567C8D] to-[#2F4156] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 mb-12 sm:mb-16">
          {/* Left - About Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-xl sm:text-2xl font-semibold text-[#2F4156]">
                Full Stack Developer & AI Enthusiast
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2F4156]/70">
                I'm currently a 2nd-year student at <span className="font-semibold text-[#567C8D]">The Apollo University</span>, pursuing a degree in Software Product Engineering. I'm passionate about creating innovative solutions that bridge technology and real-world problems.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#2F4156]/70">
                My journey in software development has equipped me with a diverse skill set ranging from modern web technologies to artificial intelligence and machine learning. I thrive in collaborative environments and enjoy tackling challenging problems.
              </p>
            </div>

            <div className="space-y-2 sm:space-y-3 pt-2 sm:pt-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-[#567C8D] flex-shrink-0" />
                <p className="text-sm sm:text-base text-[#2F4156]/70">
                  <span className="font-semibold text-[#2F4156]">Problem Solver:</span> Strong analytical skills with a focus on efficient algorithms and clean code
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-[#567C8D] flex-shrink-0" />
                <p className="text-sm sm:text-base text-[#2F4156]/70">
                  <span className="font-semibold text-[#2F4156]">Team Player:</span> Experience in collaborative projects and agile development
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-[#567C8D] flex-shrink-0" />
                <p className="text-sm sm:text-base text-[#2F4156]/70">
                  <span className="font-semibold text-[#2F4156]">Fast Learner:</span> Constantly exploring new technologies and best practices
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right - Quick Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4 sm:gap-6"
          >
            {[
              { label: 'Years of Study', value: '2+' },
              { label: 'Projects Completed', value: '10+' },
              { label: 'Technologies', value: '15+' },
              { label: 'Problem Solving', value: '500+' },
            ].map((stat, index) => (
              <div
                key={index}
                className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#C8D9E6]/30 to-[#F5EFEB]/50 border border-[#C8D9E6] text-center"
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#567C8D] to-[#2F4156] bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#2F4156]/70 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-[#C8D9E6] shadow-md hover:shadow-xl hover:border-[#567C8D] transition-all duration-300"
            >
              <skill.icon className="text-3xl sm:text-4xl text-[#567C8D] mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-semibold text-[#2F4156] mb-3 sm:mb-4">
                {skill.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skill.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-2.5 sm:px-3 py-1 text-xs font-medium rounded-full bg-[#C8D9E6]/40 text-[#2F4156]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
