import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo.js';
import heroImage from '../../assets/UI/IMG-20210108-WA0076.png';

const HomeHeroSection = () => {
  const nameWords = personalInfo.fullName.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  return (
    <section id="hero" className="h-screen flex items-center justify-center pt-16 pb-8 px-6 relative">
      <div className="max-w-7xl mx-auto w-full h-full flex items-center">
        <div className="flex flex-col items-center justify-center space-y-3 md:space-y-5 w-full">
          {/* Hero Image with Animated Glow Ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64"
          >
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
            
            {/* B&W Headshot */}
            <div className="relative z-10 w-full h-full rounded-full overflow-hidden">
              <img
                src={heroImage}
                alt="Mbabazi Catherine Uwera"
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </motion.div>

          {/* Name with Staggered Animation */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.h1
              className="text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem] font-serif font-bold text-white leading-[1.1] tracking-[-0.02em] flex flex-wrap justify-center gap-x-2 gap-y-1 md:gap-x-3 md:gap-y-2"
            >
              {nameWords.map((word, index) => (
                <motion.span
                  key={index}
                  variants={wordVariants}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-center max-w-3xl px-4 space-y-4"
          >
            <p className="text-sm sm:text-base md:text-lg text-[#A0A0A0] leading-[1.4] md:leading-[1.5]">
              A passionate actress with experience in dynamic film and television roles
            </p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-wrap items-center justify-center gap-3 md:gap-4 pt-2"
            >
              <a
                href="/resume.pdf"
                download
                className="px-6 py-3 border border-white text-white hover:bg-white hover:text-black transition-all duration-300 text-sm md:text-base font-medium"
              >
                Download CV
              </a>
              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector('#contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-6 py-3 bg-[#50C878] text-black hover:bg-[#50C878]/80 transition-all duration-300 text-sm md:text-base font-medium"
              >
                Book Now
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeHeroSection