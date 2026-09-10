import React from 'react';
import Hero from '../components/Hero';
import AboutUs from '../components/AboutUs';
import WhatWeDo from '../components/WhatWeDo';
import OurImpact from '../components/OurImpact';
import OurFocus from '../components/OurFocus';
import Programs from '../components/Programs';
import VisionMission from '../components/VisionMission';
import ImpactStories from '../components/ImpactStories';
import Subscribe from '../components/Subscribe';

export const Home: React.FC = () => {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <Hero />

      {/* About Us Section */}
      <AboutUs />

      {/* What We Do Section */}
      <WhatWeDo />

      {/* Our Impact Section */}
      <OurImpact />

      {/* Our Focus Section */}
      <OurFocus />

      {/* Our Programs Section */}
      <Programs />

      {/* Vision & Mission Section */}
      <VisionMission />

      {/* Impact Stories Section */}
      <ImpactStories />

      {/* Subscribe Section */}
      <Subscribe />
    </main>
  );
};

export default Home;
