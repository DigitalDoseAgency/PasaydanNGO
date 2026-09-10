import React, { useState, useEffect, useCallback, useRef } from 'react';
import AnimatedSection from './AnimatedSection';
import { FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa';
import SectionTitle from './SectionTitle';

import avatarRamesh from '../assets/avatar_ramesh.png';
import avatarSunita from '../assets/avatar_sunita.png';
import avatarPriya from '../assets/avatar_priya.png';
import avatarArjun from '../assets/avatar_arjun.png';
import avatarKavita from '../assets/avatar_kavita.png';

interface Story {
  id: number;
  quote: string;
  name: string;
  role: string;
  program: string;
  avatar: string;
  initials: string;
  avatarBg: string;
  avatarColor: string;
}

const stories: Story[] = [
  {
    id: 1,
    quote:
      'Thanks to Pasaydan Foundation, my mother receives regular medication and care. Your support has given our family hope and strength.',
    name: 'Ramesh Sharma',
    role: 'Beneficiary',
    program: 'Elderly Care Program',
    avatar: avatarRamesh,
    initials: 'RS',
    avatarBg: 'bg-[#EAF2EC]',
    avatarColor: 'text-primary',
  },
  {
    id: 2,
    quote:
      'The nutrition program helped my children stay healthy and active. I am grateful for the care and support that we receive.',
    name: 'Sunita Verma',
    role: 'Beneficiary',
    program: 'Nutrition Support Program',
    avatar: avatarSunita,
    initials: 'SV',
    avatarBg: 'bg-[#FFF0E5]',
    avatarColor: 'text-[#D96614]',
  },
  {
    id: 3,
    quote:
      'The women empowerment program gave me the confidence to stand independent and build a better future for me and my family.',
    name: 'Priya D.',
    role: 'Beneficiary',
    program: 'Women Empowerment Program',
    avatar: avatarPriya,
    initials: 'PD',
    avatarBg: 'bg-[#F0EBFA]',
    avatarColor: 'text-[#6C47BD]',
  },
  {
    id: 4,
    quote:
      'Pasaydan Foundation has been a beacon of hope for our entire community. Their healthcare initiatives have saved countless lives.',
    name: 'Arjun Mehta',
    role: 'Beneficiary',
    program: 'Healthcare Program',
    avatar: avatarArjun,
    initials: 'AM',
    avatarBg: 'bg-[#E6F4FA]',
    avatarColor: 'text-[#1A7CA3]',
  },
  {
    id: 5,
    quote:
      'I never thought I would be able to provide proper meals for my family. This program changed everything for us.',
    name: 'Kavita Rao',
    role: 'Beneficiary',
    program: 'Community Development Program',
    avatar: avatarKavita,
    initials: 'KR',
    avatarBg: 'bg-[#FEF5E7]',
    avatarColor: 'text-[#B2700E]',
  },
];

export const ImpactStories: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [visibleCount, setVisibleCount] = useState(() => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 768) return 1;
      if (window.innerWidth < 1024) return 2;
    }
    return 3;
  });
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setActiveIndex((prev) => {
      const maxIndex = stories.length - visibleCount;
      return Math.min(Math.max(0, prev), maxIndex);
    });
  }, [visibleCount]);

  const totalDots = stories.length - visibleCount + 1;

  const goTo = useCallback(
    (index: number, dir: 'left' | 'right' = 'right') => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setActiveIndex(index);
        setAnimating(false);
      }, 400);
    },
    [animating]
  );

  const next = useCallback(() => {
    const nextIdx = activeIndex < totalDots - 1 ? activeIndex + 1 : 0;
    goTo(nextIdx, 'right');
  }, [activeIndex, totalDots, goTo]);

  const prev = useCallback(() => {
    const prevIdx = activeIndex > 0 ? activeIndex - 1 : totalDots - 1;
    goTo(prevIdx, 'left');
  }, [activeIndex, totalDots, goTo]);

  // Auto-advance every 5s
  useEffect(() => {
    autoRef.current = setInterval(next, 5000);
    return () => {
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, [next]);

  const resetTimer = () => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(next, 5000);
  };

  const handleDot = (i: number) => {
    const dir = i > activeIndex ? 'right' : 'left';
    goTo(i, dir);
    resetTimer();
  };

  const handlePrev = () => {
    prev();
    resetTimer();
  };

  const handleNext = () => {
    next();
    resetTimer();
  };

  // Visible stories window
  const visibleStories = stories.slice(activeIndex, activeIndex + visibleCount);

  return (
    <section id="impact-stories" className="py-12 relative overflow-hidden bg-[#FAFAF7] border-b border-accent/20">
      {/* Subtle background decorative blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-br-[12rem] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-secondary/5 rounded-tl-[12rem] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full pointer-events-none blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">

        {/* Section Header */}
        <AnimatedSection animation="slide-up" duration="duration-700">
          <SectionTitle
                                title="Impact Stories "
                                align="center"
                              />

          <p className="text-center text-text-muted font-sans text-base md:text-lg font-light max-w-2xl mx-auto mb-14 leading-relaxed">
            Real stories from real people whose lives have been touched by your kindness and our programs
          </p>
        </AnimatedSection>

        {/* Cards Carousel */}
        <AnimatedSection animation="slide-up" duration="duration-1000" delay="delay-200">
          <div className="relative">

            {/* Left Arrow */}
            <button
              onClick={handlePrev}
              aria-label="Previous story"
              className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg border border-accent/60 text-primary hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 flex items-center justify-center group"
            >
              <FaChevronLeft className="w-4 h-4 md:w-5 md:h-5 group-hover:-translate-x-0.5 transition-transform duration-200" />
            </button>

            {/* Right Arrow */}
            <button
              onClick={handleNext}
              aria-label="Next story"
              className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg border border-accent/60 text-primary hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 flex items-center justify-center group"
            >
              <FaChevronRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-0.5 transition-transform duration-200" />
            </button>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-2">
              {visibleStories.map((story, idx) => (
                <StoryCard
                  key={`${story.id}-${activeIndex}`}
                  story={story}
                  idx={idx}
                  animating={animating}
                  direction={direction}
                />
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Dot Navigation */}
        <div className="flex items-center justify-center gap-3 mt-10">
          {Array.from({ length: totalDots }).map((_, i) => (
            <button
              key={i}
              onClick={() => handleDot(i)}
              aria-label={`Go to story group ${i + 1}`}
              className={`transition-all duration-500 rounded-full ${
                i === activeIndex
                  ? 'w-8 h-3 bg-primary shadow-md'
                  : 'w-3 h-3 bg-accent hover:bg-primary/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── Individual Story Card ─────────────────────────────────────── */

interface StoryCardProps {
  story: Story;
  idx: number;
  animating: boolean;
  direction: 'left' | 'right';
}

const StoryCard: React.FC<StoryCardProps> = ({ story, idx, animating, direction }) => {
  const [mounted, setMounted] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Stagger the entrance animation by card index
    const timer = setTimeout(() => setMounted(true), idx * 80);
    return () => clearTimeout(timer);
  }, [idx]);

  const slideClass = animating
    ? direction === 'right'
      ? '-translate-x-6 opacity-0'
      : 'translate-x-6 opacity-0'
    : mounted
    ? 'translate-x-0 opacity-100'
    : direction === 'right'
    ? 'translate-x-8 opacity-0'
    : '-translate-x-8 opacity-0';

  return (
    <div
      className={`group relative bg-white rounded-2xl p-7 shadow-sm border border-[#E8EDE8] hover:shadow-xl hover:border-primary/20 transition-all duration-500 flex flex-col justify-between min-h-[220px] cursor-pointer transform ${slideClass}`}
      style={{ transitionDelay: `${idx * 60}ms` }}
    >
      {/* Top-left decorative corner accent */}
      <div className="absolute top-0 left-0 w-20 h-20 bg-primary/4 rounded-br-[4rem] rounded-tl-2xl pointer-events-none transition-all duration-500 group-hover:bg-primary/8 group-hover:w-24 group-hover:h-24" />

      {/* Quote icon */}
      <div className="relative z-10">
        <div className="mb-4">
          <FaQuoteLeft className="w-8 h-6 text-secondary opacity-80" />
        </div>

        <p className="font-sans text-text-dark text-[15px] leading-relaxed font-normal">
          {story.quote}
        </p>
      </div>

      {/* Bottom: Avatar + Name */}
      <div className="relative z-10 mt-6 flex items-center gap-3">
        {/* Avatar circle with image or initials fallback */}
        <div
          className={`w-12 h-12 rounded-full overflow-hidden flex items-center justify-center font-sans font-bold text-sm shrink-0 border-2 border-white shadow-md ring-2 ring-accent/40 group-hover:ring-primary/20 transition-all duration-300 ${story.avatarBg} ${story.avatarColor}`}
        >
          {story.avatar && !imageError ? (
            <img 
              src={story.avatar} 
              alt={story.name} 
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            story.initials
          )}
        </div>

        <div>
          <p className="font-sans font-bold text-text-dark text-sm leading-tight">{story.name}</p>
          <p className="font-sans text-text-muted text-xs mt-0.5">{story.role}</p>
          <p className="font-sans text-secondary text-xs font-medium mt-0.5">{story.program}</p>
        </div>
      </div>

      {/* Subtle bottom right accent */}
      <div className="absolute bottom-0 right-0 w-10 h-10 bg-secondary/5 rounded-tl-2xl rounded-br-2xl pointer-events-none transition-all duration-500 group-hover:bg-secondary/10 group-hover:w-14 group-hover:h-14" />
    </div>
  );
};

export default ImpactStories;
