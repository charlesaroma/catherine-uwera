import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { personalInfo } from '../../data/personalInfo.js';

const HomeHeroSection = () => {
  return (
    <section className="pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="text-white">Catherine</span>
              <br />
              <span className="text-pink-500">Uwera</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light">
              {personalInfo.title}
            </p>
            <p className="text-lg text-gray-400 leading-relaxed max-w-lg">
              {personalInfo.bio}
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <Link
                to="/gallery"
                className="bg-pink-600 hover:bg-pink-700 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
              >
                View My Work
              </Link>
              <Link
                to="/contact"
                className="border border-pink-500 hover:bg-pink-500 px-8 py-3 rounded-full font-semibold transition-all duration-300"
              >
                Get In Touch
              </Link>
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <img
                src={personalInfo.profileImage}
                alt="Catherine Uwera"
                className="relative z-10 w-full h-96 object-cover rounded-full shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeHeroSection