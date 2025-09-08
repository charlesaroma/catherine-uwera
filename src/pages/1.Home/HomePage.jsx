import React from 'react';
import HomeHeroSection from '../../components/1.HomeComponents/1.HomeHeroSection.jsx';
import HomeStatsSection from '../../components/1.HomeComponents/2.HomeStatsSection.jsx';
import HomeSocialSection from '../../components/1.HomeComponents/3.HomeSocialSection.jsx';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <HomeHeroSection />
      <HomeStatsSection />
      <HomeSocialSection />
    </div>
  );
};

export default HomePage;