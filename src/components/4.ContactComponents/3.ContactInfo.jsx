import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import { personalInfo } from '../../data/personalInfo.js';

const ContactInfo = () => {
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
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="bg-pink-600 p-3 rounded-full">
              <Icon icon="lucide:phone" className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold">Phone</p>
              <p className="text-gray-400">{personalInfo.contact.phone}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-pink-600 p-3 rounded-full">
              <Icon icon="lucide:mail" className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold">Email</p>
              <p className="text-gray-400">{personalInfo.contact.email}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-pink-600 p-3 rounded-full">
              <Icon icon="lucide:map-pin" className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold">Location</p>
              <p className="text-gray-400">{personalInfo.contact.location}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div>
        <h3 className="text-xl font-bold mb-4">Follow Me</h3>
        <div className="flex space-x-4">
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
      </div>

      {/* Professional Image */}
      <div className="relative">
        <img
          src={personalInfo.profileImage}
          alt="Catherine Uwera"
          className="w-full h-64 object-cover rounded-2xl shadow-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
        <div className="absolute bottom-4 left-4">
          <p className="text-white font-bold text-lg">Catherine Uwera</p>
          <p className="text-pink-400">{personalInfo.title}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactInfo;
