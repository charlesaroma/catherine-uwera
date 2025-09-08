import React from 'react';
import { Icon } from '@iconify/react';
import { personalInfo } from '../../data/personalInfo.js';

// A simple footer component for the portfolio.
const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 text-center mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="text-left md:text-left">
              <h3 className="text-2xl font-bold font-serif tracking-widest mb-2">Catherine Uwera</h3>
              <p className="text-gray-400 text-sm">{personalInfo.title}</p>
            </div>

            {/* Quick Links */}
            <div className="text-center">
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="/" className="block text-gray-400 hover:text-pink-500 transition-colors duration-300">Home</a>
                <a href="/bio" className="block text-gray-400 hover:text-pink-500 transition-colors duration-300">Bio</a>
                <a href="/gallery" className="block text-gray-400 hover:text-pink-500 transition-colors duration-300">Gallery</a>
                <a href="/contact" className="block text-gray-400 hover:text-pink-500 transition-colors duration-300">Contact</a>
              </div>
            </div>

            {/* Contact Info */}
            <div className="text-right md:text-right">
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>{personalInfo.contact.location}</p>
                <p>{personalInfo.contact.phone}</p>
                <p>{personalInfo.contact.email}</p>
              </div>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="flex justify-center space-x-6 mb-8">
            <a 
              href={`https://instagram.com/${personalInfo.contact.social.instagram.replace('@', '')}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-full hover:scale-110 transition-transform duration-300"
            >
              <Icon icon="lucide:instagram" className="w-5 h-5" />
            </a>
            <a 
              href={`https://tiktok.com/${personalInfo.contact.social.tiktok.replace('@', '')}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-gradient-to-r from-black to-gray-800 p-3 rounded-full hover:scale-110 transition-transform duration-300 border border-gray-600"
            >
              <Icon icon="lucide:music" className="w-5 h-5" />
            </a>
            <a 
              href={`mailto:${personalInfo.contact.email}`} 
              className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-full hover:scale-110 transition-transform duration-300"
            >
              <Icon icon="lucide:mail" className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 pt-6">
            <p className="text-sm font-light text-gray-400">
              &copy; {new Date().getFullYear()} Catherine Uwera. All rights reserved.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Passionate actress ready to bring your stories to life.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
