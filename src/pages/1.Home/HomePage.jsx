import React from 'react';

// Home Components
import HomeHeroSection from '../../components/1.HomeComponents/1.HomeHeroSection.jsx';
import HomeFilmographySection from '../../components/1.HomeComponents/4.HomeFilmographySection.jsx';

// Bio Components
import BioHeroSection from '../../components/2.BioComponents/1.BioHeroSection.jsx';
import BioSkillsSection from '../../components/2.BioComponents/4.BioSkillsSection.jsx';

// Gallery Components
import GallerySection from '../../components/3.GalleryComponents/GallerySection.jsx';

// Contact Components
import ContactHeroSection from '../../components/4.ContactComponents/1.ContactHeroSection.jsx';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <HomeHeroSection />

      {/* About Me Section */}
      <BioHeroSection />

      {/* Skills & Lifestyle Section (Includes Specs) */}
      <BioSkillsSection />

      {/* Projects/Filmography Section */}
      <HomeFilmographySection />

      {/* Gallery Section */}
      <GallerySection />

      {/* Contact Section */}
      <ContactHeroSection />
    </div>
  );
};

export default HomePage;