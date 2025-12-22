import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../../data/projects.js';

const HomeFilmographySection = () => {
  return (
    <section id="projects" className="min-h-screen flex items-center justify-center pt-16 px-6">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-0"
        >
          <h2 className="text-[1.9375rem] md:text-[2.4375rem] font-serif font-bold text-white mb-8 tracking-[-0.015em]">
            Notable Projects
          </h2>

          <div className="space-y-0">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="border-b border-white/10 py-4 last:border-b-0"
              >
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                  <div>
                    <span className="text-white font-medium">{project.title}</span>
                    <span className="text-[#A0A0A0] mx-2">as</span>
                    <span className="text-white">{project.role}</span>
                  </div>
                  <div className="text-[#A0A0A0] text-sm md:text-base">
                    ({project.production})
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeFilmographySection;

