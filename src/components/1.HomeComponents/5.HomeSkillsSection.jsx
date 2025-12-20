import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../../data/skills.js';
import { hobbies } from '../../data/hobbies.js';
import { personalInfo } from '../../data/personalInfo.js';
import heroImage from '../../assets/UI/IMG-20210108-WA0076.png';

const HomeSkillsSection = () => {
  return (
    <section id="about" className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          {/* Bio and Image Side by Side */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center pb-12 border-b border-white/10">
            {/* Bio Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h2 className="text-[1.9375rem] md:text-[2.4375rem] font-serif font-bold text-white tracking-[-0.015em]">
                About Me
              </h2>
              <p className="text-base text-[#A0A0A0] leading-[1.5]">
                {personalInfo.bio}
              </p>
            </motion.div>

            {/* Image with Emerald Glow */}
            <div className="relative w-full max-w-[280px] mx-auto aspect-square">
              {/* Animated Emerald Glow Ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="absolute w-full h-full rounded-full bg-[#50C878] opacity-20 blur-3xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.3, 0.2],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute w-[110%] h-[110%] rounded-full border border-[#50C878] opacity-30"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="absolute w-[105%] h-[105%] rounded-full border border-[#50C878] opacity-20"></div>
              </div>
              
              {/* B&W Image */}
              <div className="relative z-10 w-full h-full rounded-full overflow-hidden">
                <img
                  src={heroImage}
                  alt="Mbabazi Catherine Uwera"
                  className="w-full h-full object-cover grayscale"
                />
              </div>
            </motion.div>
          </div>

          {/* Skills & Lifestyle */}
          <div className="space-y-8">
            <h2 className="text-[1.9375rem] md:text-[2.4375rem] font-serif font-bold text-white tracking-[-0.015em]">
              Skills & Lifestyle
            </h2>
          
            {/* Skill Set */}
            <div>
              <h3 className="text-[1.5625rem] font-serif font-semibold text-white mb-4 leading-[1.3]">
                Skill Set
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-base text-[#A0A0A0] leading-[1.5]"
                  >
                    {skill.name}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Hobbies */}
            <div>
              <h3 className="text-[1.5625rem] font-serif font-semibold text-white mb-4 leading-[1.3]">
                Hobbies
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {hobbies.map((hobby, index) => (
                  <motion.div
                    key={hobby.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (skills.length + index) * 0.1 }}
                    className="text-base text-[#A0A0A0] leading-[1.5]"
                  >
                    {hobby.name}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeSkillsSection;

