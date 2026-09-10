import React, { useState, useEffect } from 'react';
import { FaChevronUp, FaWhatsapp } from 'react-icons/fa';

export const FloatingActions: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div 
      className={`fixed bottom-6 right-6 z-40 flex flex-col gap-3 transition-all duration-300 transform ${
        isVisible 
          ? 'translate-y-0 opacity-100 pointer-events-auto' 
          : 'translate-y-8 opacity-0 pointer-events-none'
      }`}
    >
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919324429442"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#20ba5a] hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
      >
        <FaWhatsapp className="w-7 h-7" />
      </a>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary-hover hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer border-2 border-white/20"
      >
        <FaChevronUp className="w-5 h-5" />
      </button>
    </div>
  );
};

export default FloatingActions;
