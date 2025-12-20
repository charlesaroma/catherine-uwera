import React from 'react';
import { personalInfo } from '../../data/personalInfo.js';

const Footer = () => {
  const { contact } = personalInfo;
  
  return (
    <footer id="contact" className="bg-black text-white py-16 px-6 border-t border-white/10">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-8">
          {/* Location */}
          <div>
            <p className="text-base text-[#A0A0A0] leading-[1.5]">{contact.location}</p>
          </div>

          {/* Contact Info */}
          <div>
            <p className="text-base text-[#A0A0A0] leading-[1.5]">
              {contact.email} | {contact.phone}
            </p>
          </div>

          {/* Social Handles */}
          <div>
            <p className="text-base text-[#A0A0A0] leading-[1.5]">
              {contact.social.instagram} and {contact.social.tiktok}
            </p>
          </div>

          {/* Built By */}
          <div className="pt-8 border-t border-white/10">
            <p className="text-sm text-[#A0A0A0] leading-[1.5]">
              Built by <span className="text-[#50C878]">Charles Aroma</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
