import React from 'react';
import AnimatedSection from './AnimatedSection';
import ourImpactImg from '../assets/ourImpact.png';
import ourImpactDesktopImg from '../assets/our_impact_desktop_new.png';
import SectionTitle from './SectionTitle';
import { FaUsers, FaStethoscope, FaBed, FaHeart } from 'react-icons/fa';
import CountUp from './CountUp';

interface StatItem {
  number: string;
  label: string;
  icon: React.ReactNode;
}

export const OurImpact: React.FC = () => {
  const stats: StatItem[] = [
    {
      number: '35,000+',
      label: 'Lives supported',
      icon: <FaUsers className="w-5 h-5 md:w-7 md:h-7 text-primary" />
    },
    {
      number: '200+',
      label: 'Health Camps',
      icon: <FaStethoscope className="w-5 h-5 md:w-7 md:h-7 text-primary" />
    },
    {
      number: '117',
      label: 'Hospital Beds',
      icon: <FaBed className="w-5 h-5 md:w-7 md:h-7 text-primary" />
    },
    {
      number: '24/7',
      label: 'Charitable Healthcare',
      icon: <FaHeart className="w-5 h-5 md:w-7 md:h-7 text-primary" />
    }
  ];

  return (
    <section 
      id="impact" 
      className="pt-12 pb-0 relative overflow-hidden bg-[#CBD6F1]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center">
        
        {/* Custom line-accented title */}
        <AnimatedSection animation="slide-up" duration="duration-700" className="w-full">
         
           <SectionTitle
                      title="Our Impact"
                      align="center"
                    />
        </AnimatedSection>

        {/* Stats horizontal cards grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 w-full ">
          {stats.map((stat, idx) => (
            <AnimatedSection
              key={stat.label}
              animation="slide-up"
              duration="duration-700"
              delay={idx === 1 ? 'delay-100' : idx === 2 ? 'delay-200' : idx === 3 ? 'delay-300' : ''}
              className="w-full flex"
            >
              <div className="flex items-center gap-2 sm:gap-4 bg-white/40 border border-white/30 p-3 sm:p-4 rounded-2xl sm:rounded-3xl w-full hover:-translate-y-1 hover:shadow-lg transition-all duration-300 select-none group">
                {/* Circle Badge */}
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white/60 text-primary rounded-full flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300 shrink-0">
                  {stat.icon}
                </div>
                {/* Stats Texts */}
                <div className="flex flex-col text-left">
                  <span className="font-sans font-black text-2xl lg:text-3xl text-primary leading-none mb-1">
                    <CountUp end={stat.number} />
                  </span>
                  <span className="font-sans font-extrabold text-[11px] lg:text-[13px] text-text-dark/90 leading-tight uppercase tracking-wide">
                    {stat.label}
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Highlight caption */}
        <AnimatedSection animation="slide-up" duration="duration-700" delay="delay-400">
          <p className="text-xl md:text-2xl lg:text-3xl font-sans font-extrabold text-primary text-center mt-8 leading-relaxed">
            We couldn't have done this without <span className="text-secondary uppercase">YOU</span>
          </p>
        </AnimatedSection>

      </div>

      {/* Bleed School Children / Community Image - outside the max-w-7xl div for full-screen bleed */}
      <div className="w-full flex justify-center relative z-20">
        
        {/* Mobile View Image */}
        <div className="w-full block lg:hidden overflow-hidden -mt-10 -mb-5">
          <AnimatedSection animation="slide-up" duration="duration-1000" delay="delay-500">
            <img 
              src={ourImpactImg} 
              alt="Pasaydan Foundation supported school children" 
              className="w-full h-auto"
              loading="lazy"
            />
          </AnimatedSection>
        </div>

        {/* Desktop View Custom Designed Section */}
        <div className="hidden lg:flex flex-col items-center justify-center w-full max-w-6xl px-6 relative mt-6 mb-16">
          
          {/* Subtle decorative pulsing glowing backgrounds */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-primary/10 rounded-full blur-[80px] -z-10 animate-pulse-ring" style={{ animationDuration: '6s' }} />
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[80px] -z-10 animate-pulse-ring" style={{ animationDuration: '8s' }} />

          <AnimatedSection animation="zoom-in" duration="duration-1000" delay="delay-500" className="relative w-full max-w-4xl flex justify-center">
            
            {/* Main Interactive Image Card */}
            <div className="relative w-full rounded-[2.5rem] p-4 bg-white/40 backdrop-blur-md border border-white/40 shadow-2xl shadow-primary/15 transition-all duration-700 ease-out hover:scale-[1.02] hover:shadow-primary/25 hover:rotate-[0.5deg] group overflow-hidden">
              
              {/* Outer frame styling */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/30 via-transparent to-white/50 opacity-100 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />

              {/* Styled Image Container */}
              <div className="relative w-full h-[480px] rounded-[2rem] overflow-hidden border-4 border-white shadow-inner">
                <img 
                  src={ourImpactDesktopImg} 
                  alt="Pasaydan Foundation supported community volunteers and children" 
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Visual gloss overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
                
                {/* Gradient tint at the bottom of the photo */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none" />
              </div>

              {/* Floating Badge 1: Healthcare / Volunteer Service */}
              <div className="absolute top-10 -left-6 bg-white/95 backdrop-blur-md border border-[#CBDDCF] p-4 rounded-2xl shadow-xl flex items-center gap-3 transition-all duration-500 group-hover:translate-x-2 animate-float-bubble-1 select-none max-w-xs">
                <div className="w-10 h-10 bg-[#EAF2EC] text-primary rounded-xl flex items-center justify-center shadow-inner shrink-0">
                  <FaHeart className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-sans font-bold text-xs uppercase tracking-wider text-primary">Healthcare Support</p>
                  <p className="font-sans text-xs font-semibold text-text-dark/80 mt-0.5 leading-snug">Delivering free treatment, diagnostic services & medicines</p>
                </div>
              </div>

              {/* Floating Badge 2: Community & Nutritional Welfare */}
              <div className="absolute bottom-12 -right-6 bg-white/95 backdrop-blur-md border border-[#FFE0CC] p-4 rounded-2xl shadow-xl flex items-center gap-3 transition-all duration-500 group-hover:-translate-x-2 animate-float-bubble-3 select-none max-w-xs">
                <div className="w-10 h-10 bg-[#FFF0E5] text-secondary rounded-xl flex items-center justify-center shadow-inner shrink-0">
                  <FaUsers className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-sans font-bold text-xs uppercase tracking-wider text-secondary">Nutrition & Hope</p>
                  <p className="font-sans text-xs font-semibold text-text-dark/80 mt-0.5 leading-snug">Empowering underprivileged families with daily nutrition</p>
                </div>
              </div>

            </div>

          </AnimatedSection>
        </div>

      </div>
    </section>
  );
};

export default OurImpact;
