import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";

// Navigation component with a mobile-responsive menu for single-page portfolio
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { title: "About", hash: "#about" },
    { title: "Skills", hash: "#skills" },
    { title: "Projects", hash: "#projects" },
    { title: "Gallery", hash: "#gallery" },
    { title: "Contact", hash: "#contact" },
  ];

  const handleNavClick = (e, hash) => {
    e.preventDefault();
    const element = document.querySelector(hash);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center text-white transition-all duration-300 ${isScrolled ? 'bg-black/60 backdrop-blur-md' : 'bg-transparent'
      }`}>
      {/* Logo/Name */}
      <a
        href="#hero"
        onClick={(e) => handleNavClick(e, "#hero")}
        className="font-bold text-xl md:text-2xl font-serif text-white hover:text-[#50C878] transition-colors duration-300 relative z-50"
      >
        Catherine
      </a>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-8">
        {navLinks.map((link) => (
          <a
            key={link.title}
            href={link.hash}
            onClick={(e) => handleNavClick(e, link.hash)}
            className="text-base font-light text-white/80 hover:text-[#50C878] hover:scale-105 transition-all duration-300 relative group"
          >
            {link.title}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#50C878] transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, "#contact")}
          className="px-4 py-2 border border-[#50C878] text-[#50C878] hover:bg-[#50C878] hover:text-black transition-all duration-300 text-sm font-medium"
        >
          Book Now
        </a>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center relative z-50">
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
            className="fixed inset-0 h-screen w-screen bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-8 md:hidden z-40"
          >
            {navLinks.map((link) => (
              <a
                key={link.title}
                href={link.hash}
                onClick={(e) => handleNavClick(e, link.hash)}
                className="text-3xl font-serif font-light text-white/90 hover:text-[#50C878] transition-colors duration-300"
              >
                {link.title}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="px-8 py-3 border border-[#50C878] text-[#50C878] text-xl hover:bg-[#50C878] hover:text-black transition-all duration-300 font-medium"
            >
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;
