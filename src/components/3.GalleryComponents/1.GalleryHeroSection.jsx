import React from 'react';
import { motion } from 'framer-motion';

const GalleryHeroSection = () => {
  return (
    <section className="pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold">
            My <span className="text-pink-500">Gallery</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A collection of moments from my acting journey, behind-the-scenes shots, and professional headshots.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default GalleryHeroSection;
