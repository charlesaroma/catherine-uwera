import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import { personalInfo } from '../../data/personalInfo.js';

const ContactInfo = () => {
  const socialLinks = [
    {
      name: 'Instagram',
      url: `https://instagram.com/${personalInfo.contact.social.instagram.replace('@', '')}`,
      icon: 'lucide:instagram'
    },
    {
      name: 'TikTok',
      url: `https://tiktok.com/${personalInfo.contact.social.tiktok.replace('@', '')}`,
      icon: 'lucide:music'
    },
    {
      name: 'Email',
      url: `mailto:${personalInfo.contact.email}`,
      icon: 'lucide:mail'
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
        <h2 className="text-[1.9375rem] font-serif font-bold text-white mb-8 tracking-[-0.015em]">
          Contact Information
        </h2>
        <div className="space-y-6">
          <div className="flex items-center space-x-4 pb-6 border-b border-white/10">
            <div className="border border-[#50C878] p-3 rounded-full">
              <Icon icon="lucide:phone" className="w-5 h-5 text-[#50C878]" />
            </div>
            <div>
              <p className="font-medium text-white mb-1">Phone</p>
              <a href={`tel:${personalInfo.contact.phone}`} className="text-[#A0A0A0] hover:text-[#50C878] transition-colors">
                {personalInfo.contact.phone}
              </a>
            </div>
          </div>
          <div className="flex items-center space-x-4 pb-6 border-b border-white/10">
            <div className="border border-[#50C878] p-3 rounded-full">
              <Icon icon="lucide:mail" className="w-5 h-5 text-[#50C878]" />
            </div>
            <div>
              <p className="font-medium text-white mb-1">Email</p>
              <a href={`mailto:${personalInfo.contact.email}`} className="text-[#A0A0A0] hover:text-[#50C878] transition-colors break-all">
                {personalInfo.contact.email}
              </a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="border border-[#50C878] p-3 rounded-full">
              <Icon icon="lucide:map-pin" className="w-5 h-5 text-[#50C878]" />
            </div>
            <div>
              <p className="font-medium text-white mb-1">Location</p>
              <p className="text-[#A0A0A0]">{personalInfo.contact.location}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div>
        <h3 className="text-[1.5625rem] font-serif font-semibold text-white mb-6 leading-[1.3]">
          Follow Me
        </h3>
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
              className="border border-[#50C878] p-4 rounded-full hover:bg-[#50C878] transition-all duration-300 hover:scale-110 group"
            >
              <Icon icon={social.icon} className="w-5 h-5 text-[#50C878] group-hover:text-black transition-colors" />
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ContactInfo;
