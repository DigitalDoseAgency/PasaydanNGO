import React, { useState, useEffect, useRef } from 'react';
import aboutusImage from '../assets/aboutus.png';

export const AboutUs: React.FC = () => {
  const [isIntersected, setIsIntersected] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentRef = containerRef.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersected(true);
        } else {
          setIsIntersected(false);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(currentRef);

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section id="aboutus" className="py-12 relative overflow-hidden bg-white">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-48 h-48 bg-primary/5 rounded-br-[10rem] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-secondary/5 rounded-tl-[10rem] pointer-events-none" />

      <div 
        ref={containerRef}
        className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
      >
        
        {/* Left Text Column */}
        <div className="lg:col-span-6 flex flex-col justify-center text-left">
          <span 
            className={`text-secondary font-sans font-bold text-sm tracking-widest uppercase mb-3 block transition-all duration-700 ease-out ${
              isIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            ABOUT PASAYDAN FOUNDATION
          </span>
          
          <h2 className="font-serif font-black text-2xl sm:text-3xl md:text-4xl text-text-dark leading-tight mb-8">
            <span className="block pb-1.5 overflow-hidden">
              <span className={`inline-block transform transition-all duration-800 ease-out ${
                isIntersected ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'
              }`}
              style={{ transitionDelay: '150ms' }}
              >
                Our <span className='text-primary'> Commitment </span> to Care.
              </span>
            </span>
            <span className="block mt-2 pb-1.5 overflow-hidden">
              <span className={`inline-block transform transition-all duration-800 ease-out ${
                isIntersected ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'
              }`}
              style={{ transitionDelay: '300ms' }}
              >
                Our <span className='text-primary'> Mission </span> to Change Lives
              </span>
            </span>
          </h2>

          {/* Decorative accent divider bar */}
          <div className="h-1.5 w-20 rounded-full mb-8 flex gap-1">
            <span 
              className={`h-full w-12 bg-primary rounded-full transition-all duration-700 ease-out origin-left ${
                isIntersected ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
              style={{ transitionDelay: '400ms' }}
            ></span>
            <span 
              className={`h-full w-5 bg-secondary rounded-full transition-all duration-500 ease-out origin-left ${
                isIntersected ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
              style={{ transitionDelay: '550ms' }}
            ></span>
          </div>

          <p 
            className={`font-sans font-semibold text-lg text-text-dark/90 leading-relaxed mb-4 transition-all duration-800 ease-out ${
              isIntersected ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: '500ms' }}
          >
            Pasaydan Foundation is a charitable organisation dedicated to serving underprivileged communities through healthcare, food support and medicine assistance
          </p>

          <p 
            className={`font-sans font-medium text-base text-text-muted leading-relaxed mb-6 transition-all duration-800 ease-out ${
              isIntersected ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            We believe that every individual deserves access to quality care, nutritious food and essential medicines regardless of their financial backgrounds.
          </p>
        </div>

        {/* Right Visual Column */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="w-full flex justify-center">
            <div className="relative w-full rounded-[2rem] shadow-2xl bg-accent select-none group">
              {/* Decorative background outline box for offset card design */}
              <div className="absolute inset-0 border-2 border-primary/20 rounded-[2rem] translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
              <div className="absolute inset-0 bg-primary/10 rounded-[2rem] -translate-x-3 -translate-y-3 -z-20 group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />

              {/* Main image container */}
              <div className="w-full h-full rounded-[2rem] overflow-hidden">
                <img 
                  src={aboutusImage} 
                  alt="About Pasaydan Foundation Initiatives" 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;
