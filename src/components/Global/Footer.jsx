import React from 'react';
import { personalInfo } from '../../data/personalInfo.js';

const Footer = () => {
  const { contact } = personalInfo;

  return (
    <footer className="bg-black text-white py-8 px-6 border-t border-white/10">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Location & Contact */}
          <div className="space-y-1">
            <p className="text-sm text-[#A0A0A0] leading-[1.5]">{contact.location}</p>
            <p className="text-sm text-[#A0A0A0] leading-[1.5]">
              {contact.email} | {contact.phone}
            </p>
          </div>

          {/* Built By */}
          <div>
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
