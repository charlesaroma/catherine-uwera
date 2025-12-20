import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo.js';

const HomeStatsSection = () => {
  const { physicalDetails } = personalInfo;
  
  const stats = [
    { label: "Height", value: physicalDetails.height },
    { label: "Weight", value: physicalDetails.weight },
    { label: "Build", value: physicalDetails.build },
    { label: "Eyes/Hair", value: `${physicalDetails.eyeColor}/${physicalDetails.hairColor}` }
  ];

  return (
    <section id="specs" className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="space-y-2 border-b border-white/10 pb-4"
            >
              <div className="text-sm text-[#A0A0A0] font-light">{stat.label}</div>
              <div className="text-lg md:text-xl text-white font-medium">{stat.value}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HomeStatsSection;
