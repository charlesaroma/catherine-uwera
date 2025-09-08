import React from 'react';
import BioHeroSection from '../../components/2.BioComponents/1.BioHeroSection.jsx';
import BioPersonalDetails from '../../components/2.BioComponents/2.BioPersonalDetails.jsx';
import BioProjectsSection from '../../components/2.BioComponents/3.BioProjectsSection.jsx';
import BioSkillsSection from '../../components/2.BioComponents/4.BioSkillsSection.jsx';
import BioHobbiesSection from '../../components/2.BioComponents/5.BioHobbiesSection.jsx';

const BioPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <BioHeroSection />
      <BioPersonalDetails />
      <BioProjectsSection />
      <BioSkillsSection />
      <BioHobbiesSection />
    </div>
  );
};

export default BioPage;