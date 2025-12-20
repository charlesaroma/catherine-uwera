import React from 'react';
import HomeHeroSection from '../../components/1.HomeComponents/1.HomeHeroSection.jsx';
import HomeSkillsSection from '../../components/1.HomeComponents/5.HomeSkillsSection.jsx';
import HomeStatsSection from '../../components/1.HomeComponents/2.HomeStatsSection.jsx';
import HomeFilmographySection from '../../components/1.HomeComponents/4.HomeFilmographySection.jsx';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <HomeHeroSection />
      <HomeSkillsSection />
      <HomeStatsSection />
      <HomeFilmographySection />
    </div>
  );
};

export default HomePage;