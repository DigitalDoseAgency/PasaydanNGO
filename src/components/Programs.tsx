import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import LOGO from '../assets/LOGO.png';
import programsChildren from '../assets/programs_children.png';
import { FaBriefcaseMedical, FaFemale, FaHandHoldingHeart, FaUsers, FaUtensils } from 'react-icons/fa';
import SectionTitle from './SectionTitle';

interface ProgramItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  bgColor: string;
  borderColor: string;
  textColor: string;
  iconColor: string;
  hoverBgColor: string;
  hoverBorderColor: string;
  hoverShadowColor: string;
  // Positioning details for orbital circle (desktop)
  left: string;
  top: string;
  borderRadius: string;
  animationClass: string;
}

export const Programs: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const programs: ProgramItem[] = [
    {
      id: 'healthcare',
      title: 'Healthcare',
      description: 'Providing medical care, medicines and health support to those in need',
      icon: <FaBriefcaseMedical className="w-full h-full" />,
      bgColor: 'bg-[#EAF2EC]',
      borderColor: 'border-[#CBDDCF]',
      textColor: 'text-[#1F5D42]',
      iconColor: 'text-[#1F5D42]',
      hoverBgColor: 'hover:bg-[#D4E8DA]',
      hoverBorderColor: 'hover:border-[#1F5D42]',
      hoverShadowColor: 'hover:shadow-[#1F5D42]/20',
      left: '50%',
      top: '12%',
      borderRadius: 'rounded-[48%_52%_47%_53%_/_53%_48%_52%_47%]',
      animationClass: 'animate-float-bubble-0',
    },
    {
      id: 'women-empowerment',
      title: 'Women Empowerment',
      description: 'Empowering women through health, education and livelihood support',
      icon: <FaFemale className="w-full h-full" />,
      bgColor: 'bg-[#FFF0E5]',
      borderColor: 'border-[#FFE0CC]',
      textColor: 'text-[#D96614]',
      iconColor: 'text-[#D96614]',
      hoverBgColor: 'hover:bg-[#FFE0CC]',
      hoverBorderColor: 'hover:border-[#F47A20]',
      hoverShadowColor: 'hover:shadow-[#F47A20]/20',
      left: '86.1%',
      top: '38.3%',
      borderRadius: 'rounded-[53%_47%_52%_48%_/_47%_53%_47%_53%]',
      animationClass: 'animate-float-bubble-1',
    },
    {
      id: 'elderly-care',
      title: 'Elderly Care',
      description: 'Supporting senior citizens with healthcare, medicines and compassionate care',
      icon: <FaHandHoldingHeart className="w-full h-full" />,
      bgColor: 'bg-[#F0EBFA]',
      borderColor: 'border-[#E0D5F7]',
      textColor: 'text-[#6C47BD]',
      iconColor: 'text-[#6C47BD]',
      hoverBgColor: 'hover:bg-[#E0D5F7]',
      hoverBorderColor: 'hover:border-[#6C47BD]',
      hoverShadowColor: 'hover:shadow-[#6C47BD]/20',
      left: '72.3%',
      top: '80.7%',
      borderRadius: 'rounded-[46%_54%_48%_52%_/_52%_48%_54%_48%]',
      animationClass: 'animate-float-bubble-2',
    },
    {
      id: 'community-development',
      title: 'Community Development',
      description: 'Building stronger communities through awareness and sustainable initiatives',
      icon: <FaUsers className="w-full h-full" />,
      bgColor: 'bg-[#E6F4FA]',
      borderColor: 'border-[#CEE9F5]',
      textColor: 'text-[#1A7CA3]',
      iconColor: 'text-[#1A7CA3]',
      hoverBgColor: 'hover:bg-[#D5EEFA]',
      hoverBorderColor: 'hover:border-[#1A7CA3]',
      hoverShadowColor: 'hover:shadow-[#1A7CA3]/20',
      left: '27.7%',
      top: '80.7%',
      borderRadius: 'rounded-[54%_46%_53%_47%_/_48%_52%_48%_52%]',
      animationClass: 'animate-float-bubble-3',
    },
    {
      id: 'nutrition-support',
      title: 'Nutrition Support',
      description: 'Ensuring proper nutrition for children and families',
      icon: <FaUtensils className="w-full h-full" />,
      bgColor: 'bg-[#FEF5E7]',
      borderColor: 'border-[#FCE5C8]',
      textColor: 'text-[#B2700E]',
      iconColor: 'text-[#B2700E]',
      hoverBgColor: 'hover:bg-[#FBE9CE]',
      hoverBorderColor: 'hover:border-[#F47A20]',
      hoverShadowColor: 'hover:shadow-[#F47A20]/20',
      left: '13.9%',
      top: '38.3%',
      borderRadius: 'rounded-[49%_51%_52%_48%_/_50%_52%_48%_50%]',
      animationClass: 'animate-float-bubble-4',
    },
  ];

  // Helper to determine active border/glow around center logo
  const getCenterGlowClass = () => {
    if (!hoveredId) return 'border-accent';
    const match = programs.find((p) => p.id === hoveredId);
    if (!match) return 'border-accent';
    
    // Custom glowing border classes depending on active bubble hovered
    switch (hoveredId) {
      case 'healthcare': return 'border-primary ring-4 ring-[#1F5D42]/10';
      case 'women-empowerment': return 'border-[#F47A20] ring-4 ring-[#F47A20]/10';
      case 'elderly-care': return 'border-[#6C47BD] ring-4 ring-[#6C47BD]/10';
      case 'community-development': return 'border-[#1A7CA3] ring-4 ring-[#1A7CA3]/10';
      case 'nutrition-support': return 'border-[#B2700E] ring-4 ring-[#B2700E]/10';
      default: return 'border-accent';
    }
  };

  return (
    <section 
      id="programs" 
      className=" max-md:py-8 md:pt-12 relative overflow-hidden bg-white border-b border-accent/20"
    >
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-br-[15rem] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/5 rounded-tl-[15rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center">
        
        {/* Custom Section Title */}
        <AnimatedSection animation="slide-up" duration="duration-700" className="w-full">
         <SectionTitle
                               title="Our Programs"
                               align="center"
                             />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 w-full items-center">
          
          {/* Left Text / Photo Column */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left">
            <AnimatedSection animation="slide-in-left" duration="duration-1000">
              <span className="text-primary font-sans font-bold text-sm tracking-widest uppercase mb-3 block">
                At Pasaydan Foundation,
              </span>
              
              <h3 className="font-sans font-extrabold text-2xl sm:text-3xl md:text-[32px] leading-snug mb-8 text-[#14422e]">
                We provide{' '}
                <span 
                  className={`transition-all duration-300 font-black cursor-pointer ${
                    hoveredId === 'healthcare' 
                      ? 'text-secondary scale-105 inline-block drop-shadow-[0_2px_4px_rgba(244,122,32,0.15)]' 
                      : 'text-secondary'
                  }`}
                  onMouseEnter={() => setHoveredId('healthcare')}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  healthcare
                </span>
                ,{' '}
                <span 
                  className={`transition-all duration-300 font-black cursor-pointer ${
                    hoveredId === 'nutrition-support' 
                      ? 'text-secondary scale-105 inline-block drop-shadow-[0_2px_4px_rgba(244,122,32,0.15)]' 
                      : 'text-secondary'
                  }`}
                  onMouseEnter={() => setHoveredId('nutrition-support')}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  nutrition support
                </span>{' '}
                and{' '}
                <span 
                  className={`transition-all duration-300 font-black cursor-pointer ${
                    hoveredId === 'women-empowerment' || hoveredId === 'elderly-care' || hoveredId === 'community-development'
                      ? 'text-secondary scale-105 inline-block drop-shadow-[0_2px_4px_rgba(244,122,32,0.15)]' 
                      : 'text-secondary'
                  }`}
                  onMouseEnter={() => setHoveredId('community-development')}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  community welfare initiatives
                </span>{' '}
                to vulnerable individuals and families.
              </h3>

              {/* Orange border separator line at bottom left */}
              <div className="w-28 h-1.5 bg-secondary rounded-full mb-10" />

              {/* Responsive photo with premium 3D tilt, independent multi-layered float animations, and hover gloss sweep */}
              <div className="relative w-full max-w-md mx-auto lg:mx-0 [perspective:1000px] group aspect-[4/3] pb-6">
                
                {/* Layer 1: Orange background glow frame (floats independently with bubble-3) */}
                <div 
                  className="absolute inset-0 bg-secondary/10 rounded-[2rem] -translate-x-3 -translate-y-3 -z-20 transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1 origin-center [transform:rotateX(6deg)_rotateY(-10deg)] animate-float-bubble-3"
                />

                {/* Layer 2: Green background glow frame (floats independently with bubble-2) */}
                <div 
                  className="absolute inset-0 bg-primary/10 rounded-[2rem] translate-x-4 translate-y-4 -z-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2 origin-center [transform:rotateX(6deg)_rotateY(-10deg)] animate-float-bubble-2"
                />

                {/* Layer 3: Main image container with 3D tilt and hover gloss sweep (floats independently with bubble-1) */}
                <div 
                  className="w-full h-full rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-500 origin-center [transform:rotateX(6deg)_rotateY(-10deg)] group-hover:[transform:rotateX(2deg)_rotateY(-3deg)_translateZ(25px)] group-hover:shadow-primary/20 group-hover:shadow-3xl border border-white/20 bg-white animate-float-bubble-1 relative"
                >
                  <img 
                    src={programsChildren} 
                    alt="Pasaydan Foundation children and community welfare" 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Gloss shine sweep overlay */}
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Visual Orbital Wheel Column */}
          <div className="lg:col-span-7 flex items-center justify-center relative w-full select-none">
            <AnimatedSection animation="zoom-in" duration="duration-1000" className="w-full max-w-[440px] xl:max-w-[540px] aspect-square relative flex items-center justify-center">
              
              {/* DESKTOP VIEW: Orbital circular pentagram layout */}
              <div className="hidden md:block absolute inset-0 w-full h-full">
                
                {/* Dashed outer circular tracks */}
                <svg viewBox="0 0 540 540" className="absolute inset-0 w-full h-full pointer-events-none z-0">
                  {/* Subtle inner track */}
                  <circle cx="270" cy="270" r="110" fill="none" stroke="var(--color-accent)" strokeWidth="1" opacity="0.4" />
                  {/* Main dashed track */}
                  <circle cx="270" cy="270" r="205" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="5 7" opacity="0.6" />
                </svg>

                {/* Staggered pulsing glow behind logo */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35%] h-[35%] rounded-full bg-primary-light/40 border border-primary/5 -z-10 animate-pulse-ring" />
                
                {/* Center PASAYDAN Logo Container */}
                <div 
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[24%] h-[24%] min-w-[95px] min-h-[95px] rounded-full bg-white shadow-2xl flex flex-col items-center justify-center border-4 z-20 overflow-hidden transition-all duration-500 group select-none ${getCenterGlowClass()}`}
                >
                  <img 
                    src={LOGO} 
                    alt="PASAYDAN Emblem" 
                    className="w-[50%] h-[50%] object-contain mb-0.5 transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="font-serif font-black text-[9px] xl:text-xs leading-none tracking-widest text-primary">PASAYDAN</span>
                </div>

                {/* Render the 5 orbital bubbles */}
                {programs.map((item) => {
                  const isHovered = hoveredId === item.id;
                  const isAnyHovered = hoveredId !== null;
                  
                  return (
                    <div
                      key={item.id}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-15 transition-all duration-500 origin-center ${
                        isHovered 
                          ? 'scale-110 z-30' 
                          : isAnyHovered 
                            ? 'opacity-40 blur-[0.5px] scale-95' 
                            : 'opacity-100'
                      }`}
                      style={{
                        left: item.left,
                        top: item.top,
                      }}
                      onMouseEnter={() => setHoveredId(item.id)}
                      onMouseLeave={() => setHoveredId(null)}
                    >
                      {/* Floating animation wrapper */}
                      <div className={item.animationClass}>
                        {/* Bubble Content Container */}
                        <div 
                          className={`w-[145px] h-[145px] xl:w-[190px] xl:h-[190px] ${item.bgColor} border ${item.borderColor} ${item.textColor} ${item.borderRadius} p-4 xl:p-5 flex flex-col items-center justify-center text-center cursor-pointer shadow-md transition-all duration-300 hover:shadow-xl ${item.hoverBgColor} ${item.hoverBorderColor} ${item.hoverShadowColor} select-none`}
                        >
                          {/* Rounded Badge for Icon */}
                          <div className={`mb-2 xl:mb-3 p-1 xl:p-1.5 rounded-full ${item.iconColor} transition-transform duration-300`}>
                            <div className="w-7 h-7 xl:w-9 xl:h-9">
                              {item.icon}
                            </div>
                          </div>
                          {/* Title */}
                          <h4 className="font-sans font-black text-[11px] xl:text-sm tracking-wide mb-0.5 xl:mb-1 uppercase leading-tight">
                            {item.title}
                          </h4>
                          {/* Description */}
                          <p className="font-sans text-[9px] xl:text-[11px] font-medium leading-normal opacity-90 px-0.5 text-text-dark">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>


              {/* MOBILE & TABLET VIEW: Compact organic list/grid cards */}
              <div className="md:hidden flex flex-col gap-6 w-full px-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
                  {programs.map((item) => (
                    <div 
                      key={item.id}
                      className={`w-full flex items-stretch`}
                    >
                      {/* Pebble organic container shape on Mobile */}
                      <div 
                        className={`w-full ${item.bgColor} border ${item.borderColor} ${item.textColor} rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-md select-none`}
                      >
                        <div className={`mb-3 p-2 rounded-full ${item.iconColor} bg-white/50 shadow-sm`}>
                          <div className="w-8 h-8">
                            {item.icon}
                          </div>
                        </div>
                        <h4 className="font-sans font-extrabold text-base tracking-wide mb-2 uppercase">
                          {item.title}
                        </h4>
                        <p className="font-sans text-base text-text-muted leading-relaxed max-w-xs">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </AnimatedSection>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Programs;
