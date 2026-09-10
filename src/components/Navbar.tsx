import React, { useState, useEffect } from 'react';
import AnimatedButton from './AnimatedButton';
import LOGO from "../assets/LOGO.png";
import { useDonate } from '../context/DonateContext';


interface NavLink {
  label: string;
  href: string;
  id: string;
}

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { openDonateModal } = useDonate();

  const links: NavLink[] = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About Us', href: '#aboutus', id: 'aboutus' },
    { label: 'What We Do', href: '#whatwedo', id: 'whatwedo' },
    { label: 'Impact', href: '#impact', id: 'impact' },
    { label: 'Programs', href: '#programs', id: 'programs' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  // Scroll handler for sticky styling and section highlighting
  useEffect(() => {
    const handleScroll = () => {
      // Set sticky state
      setScrolled(window.scrollY > 30);

      // Set active section highlight
      const scrollPosition = window.scrollY + 150; // offset for sticky navbar height
      for (const link of links) {
        const sectionEl = document.getElementById(link.id);
        if (sectionEl) {
          const top = sectionEl.offsetTop;
          const height = sectionEl.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger once on mount
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const offset = window.innerWidth >= 1536 ? 100 : 80; // height of sticky navbar on extra-large screens
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white lg:bg-bg-base/90 backdrop-blur-md border-b border-accent/30 py-3 2xl:py-4 shadow-md'
          : 'bg-white lg:bg-transparent  md:py-5 2xl:py-6 border-b border-accent/10 lg:border-b-0'
      } animate-in fade-in slide-in-from-top-4 duration-500`}
    >
      <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-6 md:px-12 2xl:px-16 flex items-center justify-between">
        {/* Logo Section */}
        <a 
          href="#home" 
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex items-center group focus:outline-none"
        >
          {/* Custom NGO Logo emblem (heart & leaf combined) */}
          <div className="w-16 h-16 2xl:w-20 2xl:h-20 flex items-center justify-center text-primary transition-transform duration-300 group-hover:scale-105">
            <img src={LOGO} alt="logo" className="w-full h-full object-contain" />
          </div>
          
          <div className="flex flex-col">
            <span className="font-serif font-extrabold text-xl 2xl:text-2xl leading-none tracking-wide text-primary">
              PASAYDAN
            </span>
            <span className="font-sans text-[10px] 2xl:text-xs leading-none tracking-widest text-secondary font-bold uppercase mt-0.5">
              FOUNDATION
            </span>
          </div>
        </a>

        {/* Desktop Menu Links */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10 2xl:gap-12">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative font-sans text-sm 2xl:text-base font-semibold tracking-wide transition-colors duration-300 py-2 focus:outline-none ${
                  isActive ? 'text-primary' : 'text-text-dark/80 hover:text-primary'
                }`}
              >
                {link.label}
                {/* Active Underline Animation */}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Desktop CTA Action Button */}
        <div className="hidden lg:block">
          <AnimatedButton
            variant="secondary"
            onClick={openDonateModal}
            className="!px-5 !py-2.5 2xl:!px-6 2xl:!py-3 !text-sm 2xl:!text-base"
          >
            Donate Now
          </AnimatedButton>
        </div>

        {/* Mobile Hamburger toggle button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 rounded-xl text-primary hover:bg-primary/10 transition-colors duration-300 focus:outline-none"
        >
          <div className="w-6 h-5 relative flex flex-col justify-between items-center overflow-hidden">
            <span
              className={`h-0.5 w-6 bg-current rounded-full transform transition-all duration-300 origin-left ${
                isOpen ? 'rotate-45 translate-x-1' : ''
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-current rounded-full transition-all duration-300 ${
                isOpen ? 'opacity-0 translate-x-4' : ''
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-current rounded-full transform transition-all duration-300 origin-left ${
                isOpen ? '-rotate-45 translate-x-1' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Drawer menu */}
      <div
        className={`lg:hidden fixed top-[60px] md:top-[68px] left-0 right-0 bg-white border-b border-accent/30 shadow-xl transition-all duration-300 ease-out transform ${
          isOpen 
            ? 'translate-y-0 opacity-100 py-6 pointer-events-auto' 
            : '-translate-y-4 opacity-0 py-0 pointer-events-none'
        }`}
      >
        <div className="px-6 flex flex-col gap-4">
          {links.map((link, idx) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-sans text-lg font-bold tracking-wide py-2.5 px-4 rounded-xl transition-all duration-300 transform ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-text-dark hover:bg-primary/5 hover:text-primary'
                } ${
                  isOpen 
                    ? 'translate-y-0 opacity-100' 
                    : '-translate-y-2 opacity-0'
                }`}
                style={{ transitionDelay: `${idx * 40}ms` }}
              >
                {link.label}
              </a>
            );
          })}
          
          <div 
            className={`mt-2 px-4 transition-all duration-300 transform ${
              isOpen ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
            }`} 
            style={{ transitionDelay: `${links.length * 40}ms` }}
          >
            <AnimatedButton
              variant="secondary"
              onClick={() => {
                setIsOpen(false);
                openDonateModal();
              }}
              className="w-full text-center"
            >
              Donate Now
            </AnimatedButton>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
