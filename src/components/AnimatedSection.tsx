import React, { useEffect, useRef, useState } from 'react';

interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: 'fade-in' | 'slide-up' | 'slide-in-left' | 'slide-in-right' | 'zoom-in';
  duration?: 'duration-300' | 'duration-500' | 'duration-700' | 'duration-1000';
  delay?: 'delay-100' | 'delay-200' | 'delay-300' | 'delay-400' | 'delay-500' | '';
  className?: string;
  threshold?: number;
  once?: boolean;
}

export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  animation = 'slide-up',
  duration = 'duration-700',
  delay = '',
  className = '',
  threshold = 0.15,
  once = false
}) => {
  const domRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && domRef.current) {
            observer.unobserve(domRef.current);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, once]);

  // Map simple animation names to classes using tw-animate-css syntax
  const animationMap = {
    'fade-in': 'animate-in fade-in',
    'slide-up': 'animate-in fade-in slide-in-from-bottom-8',
    'slide-in-left': 'animate-in fade-in slide-in-from-left-8',
    'slide-in-right': 'animate-in fade-in slide-in-from-right-8',
    'zoom-in': 'animate-in fade-in zoom-in-95'
  };

  const animationClasses = animationMap[animation] || animationMap['slide-up'];
  const activeClass = isVisible ? `${animationClasses} ${duration} ${delay}` : 'opacity-0';

  return (
    <div
      ref={domRef}
      className={`transition-all ${activeClass} ${className}`}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
