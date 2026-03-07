'use client';

import { motion } from 'framer-motion';
import { HiExternalLink, HiCode } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce application with user authentication, product management, shopping cart, and payment integration.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind'],
    github: 'https://github.com/eswars86',
    demo: '#',
    image: '/images/project1.jpg',
  },
  {
    title: 'AI Chat Application',
    description: 'Real-time chat application powered by AI for intelligent responses, with user authentication and message history.',
    technologies: ['Next.js', 'OpenAI', 'Firebase', 'TypeScript'],
    github: 'https://github.com/eswars86',
    demo: '#',
    image: '/images/project2.jpg',
  },
  {
    title: 'Task Management System',
    description: 'Collaborative task management tool with drag-and-drop functionality, team collaboration features, and real-time updates.',
    technologies: ['React', 'Express', 'PostgreSQL', 'Socket.io'],
    github: 'https://github.com/eswars86',
    demo: '#',
    image: '/images/project3.jpg',
  },
  {
    title: 'Weather Forecast App',
    description: 'Beautiful weather application with location-based forecasts, interactive maps, and detailed weather analytics.',
    technologies: ['React', 'Weather API', 'Chart.js', 'Tailwind'],
    github: 'https://github.com/eswars86',
    demo: '#',
    image: '/images/project4.jpg',
  },
  {
    title: 'Portfolio Builder',
    description: 'A platform that helps developers create stunning portfolios with customizable templates and real-time preview.',
    technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Vercel'],
    github: 'https://github.com/eswars86',
    demo: '#',
    image: '/images/project5.jpg',
  },
  {
    title: 'Fitness Tracker',
    description: 'Mobile-responsive fitness tracking app with workout plans, progress tracking, and nutrition logging.',
    technologies: ['React', 'Django', 'MySQL', 'Chart.js'],
    github: 'https://github.com/eswars86',
    demo: '#',
    image: '/images/project6.jpg',
  },
];

export default function Projects() {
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
    hidden: { opacity: 0, y: 50, scale: 0.92 },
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
    <section id="projects" className="py-20 md:py-24 lg:py-32 bg-gradient-to-b from-white via-[#FEFEFE] to-[#FCF9F7] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#2F4156] mb-4">
            Featured Projects
          </h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "5rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-[#567C8D] to-[#2F4156] mx-auto rounded-full mb-4" 
          />
          <p className="text-base md:text-lg text-[#2F4156]/70 max-w-2xl mx-auto">
            A collection of my recent work showcasing my skills in full-stack development, AI integration, and modern web technologies.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
              className="group rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-lg overflow-hidden transition-all duration-300"
            >
              {/* Project Image Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-[#F8FAFC] to-gray-100 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <HiCode className="text-6xl text-[#567C8D] opacity-20" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-[#2F4156] group-hover:text-[#567C8D] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[#2F4156]/70 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-[#E8EDF2] text-[#2F4156]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 pt-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-[#C8D9E6] text-[#567C8D] hover:border-[#567C8D] hover:text-[#2F4156] transition-all duration-300 text-sm font-medium"
                  >
                    <FaGithub className="text-base" />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#567C8D] to-[#2F4156] text-white hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm font-medium"
                  >
                    <HiExternalLink className="text-base" />
                    Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
