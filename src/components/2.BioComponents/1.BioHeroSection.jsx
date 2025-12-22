import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo.js';
import heroImage from '../../assets/UI/IMG-20210108-WA0076.png';

const BioHeroSection = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-16 px-6">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Bio and Image Side by Side */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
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
              {/* Animated Emerald Glow */}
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
              </div>

              {/* B&W Image */}
              <div className="relative z-10 w-full h-full rounded-full overflow-hidden">
                <img
                  src={heroImage}
                  alt="Mbabazi Catherine Uwera"
                  className="w-full h-full object-cover grayscale scale-125"
                  style={{ objectPosition: 'center 15%' }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BioHeroSection;
