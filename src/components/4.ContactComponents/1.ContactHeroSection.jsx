import React from 'react';
import { motion } from 'framer-motion';
import ContactForm from './2.ContactForm.jsx';
import ContactInfo from './3.ContactInfo.jsx';

const ContactHeroSection = () => {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center pt-16 pb-24 px-6">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <h2 className="text-[1.9375rem] md:text-[2.4375rem] font-serif font-bold text-white tracking-[-0.015em]">
              Get In <span className="text-[#50C878]">Touch</span>
            </h2>
            <p className="text-base text-[#A0A0A0] leading-[1.5] max-w-2xl mx-auto">
              Ready to collaborate on your next project? I'd love to hear from you!
            </p>
          </div>

          {/* Contact Grid */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <ContactForm />
            <ContactInfo />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactHeroSection;
