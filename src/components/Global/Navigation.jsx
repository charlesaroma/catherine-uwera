import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";

// Navigation component with a mobile-responsive menu.
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { title: "About", path: "/", hash: "#about" },
    { title: "Specs", path: "/", hash: "#specs" },
    { title: "Projects", path: "/", hash: "#projects" },
    { title: "Contact", path: "/", hash: "#contact" },
  ];

  const handleNavClick = (e, hash) => {
    if (location.pathname === "/" && hash) {
      e.preventDefault();
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      setIsOpen(false);
    } else {
      setIsOpen(false);
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center text-white transition-all duration-300 ${
      isScrolled ? 'bg-black/60 backdrop-blur-md' : 'bg-transparent'
    }`}>
      {/* Logo/Name */}
      <div className="font-bold text-xl md:text-2xl font-serif text-white">Catherine</div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-8">
        {navLinks.map((link) => (
          <Link
            key={link.title}
            to={link.path + link.hash}
            onClick={(e) => handleNavClick(e, link.hash)}
            className="text-base font-light text-white/80 hover:text-white transition-colors duration-300"
          >
            {link.title}
          </Link>
        ))}
        <Link
          to="/#contact"
          onClick={(e) => handleNavClick(e, "#contact")}
          className="px-4 py-2 border border-[#50C878] text-[#50C878] hover:bg-[#50C878] hover:text-black transition-all duration-300 text-sm font-medium"
        >
          Book Now
        </Link>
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
            className="absolute top-full left-0 w-full bg-black/80 backdrop-blur-md flex flex-col items-center py-4 space-y-4 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.title}
                to={link.path + link.hash}
                onClick={(e) => handleNavClick(e, link.hash)}
                className="text-lg font-light text-white/80 hover:text-white transition-colors duration-300 w-full text-center py-2"
              >
                {link.title}
              </Link>
            ))}
            <Link
              to="/#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="px-4 py-2 border border-[#50C878] text-[#50C878] hover:bg-[#50C878] hover:text-black transition-all duration-300 text-sm font-medium"
            >
              Book Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;
