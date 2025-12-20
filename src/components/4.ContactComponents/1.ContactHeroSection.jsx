import React from 'react';
import { motion } from 'framer-motion';

const ContactHeroSection = () => {
  return (
    <section className="pt-32 pb-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-[2.4375rem] md:text-[3.0625rem] font-serif font-bold text-white tracking-[-0.015em]">
            Get In <span className="text-[#50C878]">Touch</span>
          </h1>
          <p className="text-lg text-[#A0A0A0] leading-[1.5] max-w-2xl mx-auto">
            Ready to collaborate on your next project? I'd love to hear from you!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactHeroSection;
