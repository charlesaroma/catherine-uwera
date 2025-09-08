import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import { personalInfo } from '../../data/personalInfo.js';

const HomeSocialSection = () => {
  const socialLinks = [
    {
      name: 'Instagram',
      url: `https://instagram.com/${personalInfo.contact.social.instagram.replace('@', '')}`,
      icon: 'lucide:instagram',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      name: 'TikTok',
      url: `https://tiktok.com/${personalInfo.contact.social.tiktok.replace('@', '')}`,
      icon: 'lucide:music',
      gradient: 'from-black to-gray-800'
    },
    {
      name: 'Email',
      url: `mailto:${personalInfo.contact.email}`,
      icon: 'lucide:mail',
      gradient: 'from-blue-500 to-cyan-500'
    }
  ];

  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold">Connect With Me</h2>
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className={`bg-gradient-to-r ${social.gradient} p-4 rounded-full hover:scale-110 transition-transform duration-300 ${social.name === 'TikTok' ? 'border border-gray-600' : ''}`}
              >
                <Icon icon={social.icon} className="w-6 h-6" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeSocialSection;
