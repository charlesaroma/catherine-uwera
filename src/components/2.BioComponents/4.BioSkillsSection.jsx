import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import { skills } from '../../data/skills.js';
import { hobbies } from '../../data/hobbies.js';
import { personalInfo } from '../../data/personalInfo.js';

const BioSkillsSection = () => {
  const { physicalDetails } = personalInfo;

  const stats = [
    { label: "Height", value: physicalDetails.height, icon: "lucide:ruler" },
    { label: "Weight", value: physicalDetails.weight, icon: "lucide:weight" },
    { label: "Build", value: physicalDetails.build, icon: "lucide:user" },
    { label: "Eyes/Hair", value: `${physicalDetails.eyeColor}/${physicalDetails.hairColor}`, icon: "lucide:eye" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center pt-16 px-6">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-12"
        >
          {/* Main Title - Consistent Style */}
          <div className="text-center">
            <h2 className="text-[1.9375rem] md:text-[2.4375rem] font-serif font-bold text-white tracking-[-0.015em]">
              Skills & Lifestyle
            </h2>
          </div>

          <div className="space-y-12">
            {/* Visual Grid Layout */}
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">

              {/* Column 1: Skills & Hobbies */}
              <div className="space-y-10">
                {/* Skill Set */}
                <div className="space-y-6">
                  <h3 className="text-[1.5625rem] font-serif font-semibold text-white leading-[1.3] flex items-center gap-3">
                    <Icon icon="lucide:zap" className="w-5 h-5 text-[#50C878]" />
                    Skill Set
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {skills.map((skill) => (
                      <motion.div
                        key={skill.id}
                        variants={itemVariants}
                        whileHover={{ x: 5, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                        className="border border-white/10 p-3 rounded-lg flex items-center space-x-3 transition-all duration-300"
                      >
                        <div className="bg-[#50C878]/10 p-1.5 rounded">
                          <Icon icon="lucide:check" className="w-3.5 h-3.5 text-[#50C878]" />
                        </div>
                        <span className="text-sm text-[#A0A0A0] group-hover:text-white transition-colors">{skill.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Hobbies */}
                <div className="space-y-6">
                  <h3 className="text-[1.5625rem] font-serif font-semibold text-white leading-[1.3] flex items-center gap-3">
                    <Icon icon="lucide:heart" className="w-5 h-5 text-[#50C878]" />
                    Hobbies
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {hobbies.map((hobby) => (
                      <motion.div
                        key={hobby.id}
                        variants={itemVariants}
                        whileHover={{ x: 5, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                        className="border border-white/10 p-3 rounded-lg flex items-center space-x-3 transition-all duration-300"
                      >
                        <div className="bg-[#50C878]/10 p-1.5 rounded">
                          <Icon icon="lucide:star" className="w-3.5 h-3.5 text-[#50C878]" />
                        </div>
                        <span className="text-sm text-[#A0A0A0] transition-colors">{hobby.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Column 2: Physical Stats (Specs) */}
              <div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 h-full">
                  <div className="flex items-center space-x-3 mb-8">
                    <Icon icon="lucide:user" className="w-6 h-6 text-[#50C878]" />
                    <h3 className="text-[1.5625rem] font-serif font-semibold text-white leading-[1.3]">
                      Physical Stats
                    </h3>
                  </div>

                  <div className="space-y-6">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={index}
                        variants={itemVariants}
                        className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0"
                      >
                        <div className="flex items-center space-x-3">
                          <Icon icon={stat.icon} className="w-4 h-4 text-[#50C878]" />
                          <span className="text-sm text-[#A0A0A0] font-light">{stat.label}</span>
                        </div>
                        <span className="text-lg text-white font-medium">{stat.value}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Decorative element consistent with design system (Emerald accent) */}
                  <div className="mt-8 pt-6 border-t border-white/5 flex justify-end">
                    <div className="text-[0.65rem] text-[#50C878] tracking-widest uppercase opacity-70">
                      Catherine Uwera Portfolio
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BioSkillsSection;
