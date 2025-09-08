import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";

// Navigation component with a mobile-responsive menu.
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { title: "Home", path: "/" },
    { title: "Bio", path: "/bio" },
    { title: "Gallery", path: "/gallery" },
    { title: "Contact", path: "/contact" },
  ];

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md p-4 flex justify-between items-center text-white shadow-lg">
      {/* Logo/Name */}
      <div className="font-bold text-2xl font-serif tracking-widest">Catherine Uwera</div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex space-x-8">
        {navLinks.map((link) => (
          <Link
            key={link.title}
            to={link.path}
            className="text-lg font-light hover:text-red-500 transition-colors duration-300"
          >
            {link.title}
          </Link>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center">
        <button onClick={toggleMenu} className="focus:outline-none">
          {isOpen ? (
            <Icon icon="lucide:x" className="w-8 h-8" />
          ) : (
            <Icon icon="lucide:menu" className="w-8 h-8" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black/80 backdrop-blur-md flex flex-col items-center py-4 space-y-4 md:hidden shadow-lg"
          >
            {navLinks.map((link) => (
              <Link
                key={link.title}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-xl font-light text-white hover:text-red-500 transition-colors duration-300 w-full text-center py-2"
              >
                {link.title}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;
