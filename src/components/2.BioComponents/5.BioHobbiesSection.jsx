import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import { hobbies } from '../../data/hobbies.js';

const BioHobbiesSection = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="space-y-12"
        >
          <h2 className="text-3xl font-bold text-center">Hobbies & Interests</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {hobbies.map((hobby, index) => (
              <motion.div
                key={hobby.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="bg-gray-800/50 rounded-2xl p-6 text-center hover:bg-gray-700/50 transition-all duration-300"
              >
                <Icon icon={hobby.icon} className="w-8 h-8 text-pink-500 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">{hobby.name}</h3>
                <p className="text-gray-400 text-sm">{hobby.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BioHobbiesSection;
