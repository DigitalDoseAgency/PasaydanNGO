import React, { useState, useEffect, useRef } from 'react';
import HeroBanner from '../assets/HeroBanner.png';
import { useDonate } from '../context/DonateContext';

export const Hero: React.FC = () => {
  const { openDonateModal } = useDonate();
  const [isIntersected, setIsIntersected] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const currentRef = sectionRef.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersected(true);
        } else {
          setIsIntersected(false);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(currentRef);

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const handleDonateClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.preventDefault();
    openDonateModal();
  };

  return (
    <section 
      ref={sectionRef}
      id="home"
      className="relative flex flex-col lg:flex-row lg:items-center bg-bg-base overflow-hidden"
    >
      {/* Right Side Visual Column (Bleed Layout on Desktop, Top Banner on Mobile) */}
      <div className="relative lg:absolute lg:inset-y-0 lg:right-0 w-full lg:w-[55%] xl:w-[55%] 2xl:w-[50%] h-72 sm:h-96 md:h-[480px] lg:h-full select-none overflow-hidden z-0 mt-16 lg:mt-0">
        {/* Left-to-right gradient to blend image into the bg-base on Desktop */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg-base via-bg-base/40 to-transparent z-10 hidden lg:block" />
        {/* Bottom-to-top gradient on Mobile to blend image into the text section below */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg-base z-10 lg:hidden" />
        
        {/* The Image - animated in from the right */}
        <img 
          src={HeroBanner} 
          alt="Pasaydan Foundation Community Volunteers" 
          className={`w-full h-full object-cover object-[100%_center] transition-all duration-1000 ease-out ${
            isIntersected ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-12 scale-105'
          }`}
          loading="eager"
        />
      </div>

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-20 pointer-events-none min-md:pt-8 pb-16 md:py-24 lg:py-28">
        {/* Left Side Content Column */}
        <div className="max-w-xl lg:max-w-[50%] xl:max-w-[50%] 2xl:max-w-[48%] flex flex-col justify-center text-left pointer-events-auto">
          
          {/* Main Hero Title with premium split-word mask reveal */}
          <h1 className="font-serif font-extrabold text-2xl md:text-4xl lg:text-5xl text-text-dark leading-tight ">
            <span className="inline-block overflow-hidden mr-[0.25em] pb-2">
              <span className={`inline-block transform transition-all duration-800 ease-out ${
                isIntersected ? 'translate-y-0 rotate-0 opacity-100' : 'translate-y-[110%] rotate-3 opacity-0'
              }`}
              style={{ transitionDelay: '100ms' }}
              >
                Compassion
              </span>
            </span>
            <span className="inline-block overflow-hidden mr-[0.25em] pb-2">
              <span className={`inline-block transform transition-all duration-800 ease-out ${
                isIntersected ? 'translate-y-0 rotate-0 opacity-100' : 'translate-y-[110%] rotate-3 opacity-0'
              }`}
              style={{ transitionDelay: '200ms' }}
              >
                in 
              </span>
            </span>
            <span className="inline-block overflow-hidden pb-2">
              <span className={`inline-block transform transition-all duration-800 ease-out ${
                isIntersected ? 'translate-y-0 rotate-0 opacity-100' : 'translate-y-[110%] rotate-3 opacity-0'
              }`}
              style={{ transitionDelay: '300ms' }}
              >
                <span className="text-primary italic relative pl-1">
                 Action
                  <span className={`absolute bottom-1.5 left-0 h-2 bg-accent -z-10 rounded-full transition-all duration-700 ease-out origin-left ${
                    isIntersected ? 'w-full opacity-100 scale-x-100' : 'w-0 opacity-0 scale-x-0'
                  }`}
                  style={{ transitionDelay: '700ms' }}
                  />
                </span>
                <span className="text-text-dark">.</span>
              </span>
            </span>
          </h1>

          {/* Subtitle / Key Focus Areas with staggered words reveal */}
          <h2 className="font-sans font-bold text-xl md:text-2xl lg:text-3xl xl:text-4xl leading-[1.15] tracking-tight mb-6">
            <span className="inline-block overflow-hidden mr-[0.25em] pb-1">
              <span className={`inline-block transform transition-all duration-700 ease-out ${
                isIntersected ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'
              }`}
              style={{ transitionDelay: '350ms' }}
              >
                <span className="text-primary">Healthcare,</span>
              </span>
            </span>
            <span className="inline-block overflow-hidden mr-[0.25em] pb-1">
              <span className={`inline-block transform transition-all duration-700 ease-out ${
                isIntersected ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'
              }`}
              style={{ transitionDelay: '420ms' }}
              >
                <span className="text-secondary">Food</span>
              </span>
            </span>
            <span className="inline-block overflow-hidden mr-[0.25em] pb-1">
              <span className={`inline-block transform transition-all duration-700 ease-out ${
                isIntersected ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'
              }`}
              style={{ transitionDelay: '470ms' }}
              >
                <span className="text-text-dark">and</span>
              </span>
            </span>
            <br />
            <span className="inline-block overflow-hidden mr-[0.25em] pb-1">
              <span className={`inline-block transform transition-all duration-700 ease-out ${
                isIntersected ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'
              }`}
              style={{ transitionDelay: '520ms' }}
              >
                <span className="text-primary">Hope</span>
              </span>
            </span>
            <span className="inline-block overflow-hidden pb-1">
              <span className={`inline-block transform transition-all duration-700 ease-out ${
                isIntersected ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'
              }`}
              style={{ transitionDelay: '570ms' }}
              >
                <span>for every life</span>
              </span>
            </span>
          </h2>

          {/* Short Thick Orange Separator Line */}
          <div 
            className={`h-1.5 bg-secondary rounded-full mb-8 transition-all duration-1000 ease-out origin-left ${
              isIntersected ? 'w-24 opacity-100 scale-x-100' : 'w-0 opacity-0 scale-x-0'
            }`}
            style={{ transitionDelay: '620ms' }}
          />

          {/* Long Description */}
          <p 
            className={`font-sans font-semibold text-lg md:text-xl text-black leading-relaxed mb-10 max-w-xl transition-all duration-800 ease-out ${
              isIntersected ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
            style={{ transitionDelay: '700ms' }}
          >
            Pasaydan Foundation supports underprivileged families, elderly citizens, women, children and vulnerable communities through free healthcare, medicines, food assistance and charitable services
          </p>

          {/* Call to Action Button */}
          <div 
            className={`flex flex-wrap items-center gap-4 transition-all duration-800 ease-out ${
              isIntersected ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <a 
              href="#contact"
              onClick={handleDonateClick}
              className="inline-flex items-center justify-center font-sans font-bold uppercase tracking-wider px-8 py-4 bg-secondary hover:bg-secondary-hover text-white rounded-lg text-base transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-xl hover:shadow-secondary/25 active:translate-y-0 active:shadow-md cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
            >
              Donate Now
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
