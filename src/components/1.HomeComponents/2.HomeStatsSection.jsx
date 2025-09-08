import React from 'react';
import { motion } from 'framer-motion';

const HomeStatsSection = () => {
  const stats = [
    { number: "5+", label: "Notable Projects" },
    { number: "6", label: "Core Skills" },
    { number: "7", label: "Hobbies" },
    { number: "∞", label: "Passion" }
  ];

  return (
    <section className="py-16 px-6 bg-black/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="space-y-2"
            >
              <div className="text-3xl font-bold text-pink-500">{stat.number}</div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HomeStatsSection;
