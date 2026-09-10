import React from 'react';
import AnimatedSection from './AnimatedSection';
import SectionTitle from './SectionTitle';
import whoweserve1 from "../assets/whoweserve1.png";
import whoweserve2 from "../assets/whoweserve2.png";
import whoweserve3 from "../assets/whoweserve3.png";
import whoweserve4 from "../assets/whoweserve4.png";
import { FaHandHoldingHeart, FaChild, FaFemale, FaUsers } from 'react-icons/fa';

interface InitiativeCard {
  image: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const WhatWeDo: React.FC = () => {
  const initiatives: InitiativeCard[] = [
    {
      image: whoweserve1,
      title: 'ELDERLY CARE',
      description: 'Supporting senior citizens with healthcare, medicines and essential assistance',
      icon: <FaHandHoldingHeart className="w-8 h-8 text-white" />
    },
    {
      image: whoweserve2,
      title: 'CHILDREN',
      description: 'Helping malnourished and vulnerable children receive proper nutrition and care.',
      icon: <FaChild className="w-7 h-7 text-white" />
    },
    {
      image: whoweserve3,
      title: 'WOMAN EMPOWERMENT',
      description: 'Supporting women through health initiatives and community development programs',
      icon: <FaFemale className="w-8 h-8 text-white" />
    },
    {
      image: whoweserve4,
      title: 'COMMUNITY WELFARE',
      description: 'Empowering local communities with health drives, sanitation, and sustainable development initiatives.',
      icon: <FaUsers className="w-8 h-8 text-white" />
    }
  ];

  return (
    <section 
      id="whatwedo" 
      className="py-12 relative overflow-hidden bg-primary-light/30 border-b border-accent/20"
    >
      {/* Decorative accents */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-[15rem] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-tr-[15rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        {/* Section title header */}
        <AnimatedSection animation="slide-up" duration="duration-700">
          <SectionTitle
            title="Who We Serve"
            subtitle="Our Initiatives"
           
            align="center"
          />
        </AnimatedSection>

        {/* Initiatives dynamic cards grid */}
        <div className="flex flex-row md:grid md:grid-cols-2 lg:grid-cols-4 overflow-x-auto md:overflow-visible gap-6 md:gap-8 mt-5 pb-6 md:pb-0 snap-x snap-mandatory scrollbar-none -mx-6 px-6 md:mx-0 md:px-0">
          {initiatives.map((card, idx) => (
            <AnimatedSection
              key={card.title}
              animation="slide-up"
              duration="duration-700"
              delay={idx === 1 ? 'delay-100' : idx === 2 ? 'delay-200' : idx === 3 ? 'delay-300' : ''}
              className="h-full flex shrink-0 w-[280px] sm:w-[320px] snap-center md:w-full md:shrink md:snap-align-none"
            >
              {/* Card Container */}
              <div className="bg-white rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 relative flex flex-col items-center overflow-hidden border border-accent/10 w-full group">
                
                {/* Image top container */}
                <div className="w-full h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary-hover/5 z-10 transition-opacity duration-300 group-hover:opacity-0" />
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Overlapping Badge Icon */}
                <div className="absolute top-[160px] z-20 w-16 h-16 rounded-full bg-primary border-4 border-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                  {card.icon}
                </div>

                {/* Card Text Content Area */}
                <div className="pt-12 px-6 pb-8 flex flex-col items-center flex-grow text-center">
                  <h3 className="font-sans font-bold text-center tracking-wider text-primary uppercase text-base mb-3.5 group-hover:text-primary-hover transition-colors duration-300">
                    {card.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-text-muted">
                    {card.description}
                  </p>
                </div>

              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhatWeDo;
