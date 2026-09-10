import React from 'react';
import AnimatedSection from './AnimatedSection';

// Import local image assets
import focusFoodImg from '../assets/focus_food.png';
import focusMedicinesImg from '../assets/focus_medicines.png';
import focusTreatmentImg from '../assets/focus_treatment.png';
import SectionTitle from './SectionTitle';

interface FocusItem {
  image: string;
  label: string;
  textColor: string;
  bgColor: string;
}

export const OurFocus: React.FC = () => {
  const focusItems: FocusItem[] = [
    {
      image: focusFoodImg,
      label: 'Free Food',
      textColor: 'text-secondary', // orange
      bgColor: 'bg-[#FDF2E9]'
    },
    {
      image: focusMedicinesImg,
      label: 'Free Medicines',
      textColor: 'text-blue-600', // blue
      bgColor: 'bg-[#EAF5FA]'
    },
    {
      image: focusTreatmentImg,
      label: 'Free Treatment',
      textColor: 'text-primary', // dark green
      bgColor: 'bg-[#EAF2EC]'
    }
  ];

  return (
    <section 
      id="ourfocus" 
      className="py-12 relative overflow-hidden bg-white border-b border-accent/20"
    >
      {/* Decorative accents */}
      <div className="absolute top-0 left-0 w-48 h-48 bg-primary/5 rounded-br-[10rem] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-secondary/5 rounded-tl-[10rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center">
        
        {/* Custom line-accented title */}
        <AnimatedSection animation="slide-up" duration="duration-700" className="w-full">
          
          <SectionTitle
                                title="Our Focus"
                                align="center"
                              />
        </AnimatedSection>

        {/* Focus cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full max-w-5xl">
          {focusItems.map((item, idx) => (
            <AnimatedSection
              key={item.label}
              animation="slide-up"
              duration="duration-700"
              delay={idx === 1 ? 'delay-100' : idx === 2 ? 'delay-200' : ''}
              className="w-full flex"
            >
              {/* Card Container */}
              <div className="bg-white rounded-3xl border border-accent/25 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 relative flex flex-col overflow-hidden w-full group select-none">
                
                {/* Image top container */}
                <div className="w-full h-72 overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary-hover/5 z-10 transition-opacity duration-300 group-hover:opacity-0" />
                  <img 
                    src={item.image} 
                    alt={item.label} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Bottom colored label band */}
                <div className={`w-full py-5 text-center flex items-center justify-center ${item.bgColor} border-t border-accent/10`}>
                  <span className={`font-sans font-bold text-center tracking-wider text-lg lg:text-xl uppercase ${item.textColor}`}>
                    {item.label}
                  </span>
                </div>

              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OurFocus;
