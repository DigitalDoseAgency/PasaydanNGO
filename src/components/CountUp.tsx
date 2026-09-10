import React, { useEffect, useState, useRef } from 'react';

interface CountUpProps {
  end: string;
  duration?: number; // duration in ms
}

export const CountUp: React.FC<CountUpProps> = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState('');
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          if (elementRef.current) {
            observer.unobserve(elementRef.current);
          }
        }
      },
      { threshold: 0.1 }
    );
    
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isIntersecting) {
      // Show initial zero format (e.g. 0+, 0, 0/7)
      setCount(end.replace(/\d+([,.]\d+)?/g, '0'));
      return;
    }

    // Parse numeric parts of the string
    // e.g. "35,000+" -> number: 35000, suffix: "+"
    // e.g. "24/7" -> number: 24, suffix: "/7"
    const match = end.match(/^([\d,.]+)(.*)$/);
    if (!match) {
      setCount(end);
      return;
    }

    const numberStr = match[1];
    const suffix = match[2];
    const hasCommas = numberStr.includes(',');
    const target = parseFloat(numberStr.replace(/,/g, ''));
    
    if (isNaN(target)) {
      setCount(end);
      return;
    }

    let startTimestamp: number | null = null;
    
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function: easeOutQuad
      const easedProgress = progress * (2 - progress);
      const currentVal = Math.floor(easedProgress * target);
      
      const formattedVal = hasCommas 
        ? currentVal.toLocaleString('en-US') 
        : currentVal.toString();
        
      setCount(`${formattedVal}${suffix}`);
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [end, duration, isIntersecting]);

  return <span ref={elementRef}>{count}</span>;
};

export default CountUp;
