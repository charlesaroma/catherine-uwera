import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo.js';

const BioPersonalDetails = () => {
  return (
    <section className="py-16 px-6 bg-black/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl font-bold mb-6">Personal Details</h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Height:</span>
                <span>{personalInfo.physicalDetails.height}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Weight:</span>
                <span>{personalInfo.physicalDetails.weight}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Build:</span>
                <span>{personalInfo.physicalDetails.build}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Eye Color:</span>
                <span>{personalInfo.physicalDetails.eyeColor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Hair Color:</span>
                <span>{personalInfo.physicalDetails.hairColor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Location:</span>
                <span>{personalInfo.contact.location}</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src={personalInfo.profileImage}
              alt="Catherine Uwera"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BioPersonalDetails;
