import React, { useState, useEffect, useRef } from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  description,
  align = 'center',
  dark = false,
  className = ''
}) => {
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
      { threshold: 0.1 }
    );

    observer.observe(currentRef);

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const alignClasses = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  const titleColor = dark ? 'text-bg-base' : 'text-text-dark';
  const descColor = dark ? 'text-bg-base/80' : 'text-text-muted';

  // Split title into words for staggered text reveal mask animation
  const words = title.trim().split(/\s+/);

  return (
    <div 
      ref={containerRef}
      className={`flex flex-col ${alignClasses} ${className}`}
    >
      {subtitle && (
        <span 
          className={`text-secondary font-bold text-sm tracking-wider uppercase mb-3 transition-all duration-700 ease-out ${
            isIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          {subtitle}
        </span>
      )}
      
      <h2 className={`font-serif font-bold text-3xl md:text-4xl lg:text-5xl leading-tight ${titleColor}`}>
        {words.map((word, index) => (
          <span key={index} className="inline-block overflow-hidden mr-[0.25em] pb-1.5 last:mr-0">
            <span 
              className={`inline-block transform transition-all duration-800 ease-out ${
                isIntersected ? 'translate-y-0 rotate-0 opacity-100' : 'translate-y-[110%] rotate-2 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              {word}
            </span>
          </span>
        ))}
      </h2>
      
      {/* Decorative accent divider bar */}
      <div className={`h-1.5 w-16 rounded-full mt-4 mb-6 flex gap-1 ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
        <span 
          className={`h-full w-10 bg-primary rounded-full transition-all duration-700 ease-out ${
            align === 'center' ? 'origin-center' : 'origin-left'
          } ${
            isIntersected ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
          }`}
          style={{ transitionDelay: '300ms' }}
        ></span>
        <span 
          className={`h-full w-4 bg-secondary rounded-full transition-all duration-500 ease-out ${
            align === 'center' ? 'origin-center' : 'origin-left'
          } ${
            isIntersected ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
          }`}
          style={{ transitionDelay: '450ms' }}
        ></span>
      </div>

      {description && (
        <p 
          className={`text-lg leading-relaxed max-w-2xl font-light ${descColor} ${
            align === 'center' ? 'text-center' : 'text-left'
          } transition-all duration-700 ease-out ${
            isIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;

