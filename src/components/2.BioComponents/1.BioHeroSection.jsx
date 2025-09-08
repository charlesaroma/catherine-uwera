import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo.js';

const BioHeroSection = () => {
  return (
    <section className="pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold">
            About <span className="text-pink-500">Catherine</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {personalInfo.bio}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BioHeroSection;
