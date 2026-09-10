import React from 'react';
import AnimatedSection from './AnimatedSection';
import visionHealthcareWorker from '../assets/vision_healthcare_worker.png';
import kindnessGrandmother from '../assets/kindness_grandmother.png';
import { useDonate } from '../context/DonateContext';
import { FaUtensils, FaPills, FaStethoscope, FaRegSmile, FaArrowRight } from 'react-icons/fa';

export const VisionMission: React.FC = () => {
  const { openDonateModal } = useDonate();
  const pillars = [
    {
      id: 'meal',
      label: 'One Meal.',
      sublabel: 'Nourishment for the needy.',
      icon: <FaUtensils className="w-8 h-8" />,
    },
    {
      id: 'medicine',
      label: 'One Medicine.',
      sublabel: 'Relief for those in pain.',
      icon: <FaPills className="w-8 h-8" />,
    },
    {
      id: 'treatment',
      label: 'One Treatment.',
      sublabel: 'Care for a better tomorrow.',
      icon: <FaStethoscope className="w-8 h-8" />,
    },
    {
      id: 'life',
      label: 'One Life Changed.',
      sublabel: 'Hope for a brighter future.',
      icon: <FaRegSmile className="w-8 h-8" />,
    },
  ];

  return (
    <section id="vision-mission" className="relative overflow-hidden bg-[#FAF8F5] border-b border-accent/20">

      {/* ── ROW 1: Vision | Centre Image | Mission ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 min-h-[340px]">

        {/* Vision Panel */}
        <AnimatedSection animation="slide-in-left" duration="duration-700" className="flex">
          <div className="bg-[#1F5D42] flex flex-col justify-center px-10 py-14 lg:py-16 w-full">
            <div className="flex items-center gap-3 mb-6">
              {/* Orange accent bar */}
              <span className="block w-8 h-1 bg-secondary rounded-full" />
              <h3 className="font-sans font-black text-secondary text-xl tracking-widest uppercase">
                Our Vision
              </h3>
            </div>
            <p className="font-sans text-white/90 text-[15px] leading-relaxed mb-4 font-medium">
              A society where no individual is denied healthcare, food or medicines because of financial limitations.
            </p>
            <p className="font-sans text-white/70 text-[14px] leading-relaxed">
              We envision communities built on compassion, dignity and equal access to essential care.
            </p>
          </div>
        </AnimatedSection>

        {/* Centre Image */}
        <AnimatedSection animation="zoom-in" duration="duration-1000" className="flex min-h-[300px] lg:h-[480px]">
          <div className="w-full h-full overflow-hidden relative group">
            <img
              src={visionHealthcareWorker}
              alt="Pasaydan Foundation healthcare worker with children"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            {/* Subtle dark gradient at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          </div>
        </AnimatedSection>

        {/* Mission Panel */}
        <AnimatedSection animation="slide-in-right" duration="duration-700" className="flex">
          <div className="bg-[#FEF5ED] flex flex-col justify-center px-10 py-14 lg:py-16 w-full">
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-1 bg-secondary rounded-full" />
              <h3 className="font-sans font-black text-[#1F5D42] text-xl tracking-widest uppercase">
                Our Mission
              </h3>
            </div>
            <p className="font-sans text-text-dark/90 text-[15px] leading-relaxed mb-4 font-medium">
              A society where no individual is denied healthcare, food or medicines because of financial limitations.
            </p>
            <p className="font-sans text-text-muted text-[14px] leading-relaxed">
              We envision communities built on compassion, dignity and equal access to essential care.
            </p>
          </div>
        </AnimatedSection>

      </div>

      {/* ── ROW 2: Grandmother Image | Every Act of Kindness Matters ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 ">

        {/* Left: Grandmother Photo */}
        <AnimatedSection animation="slide-in-left" duration="duration-1000" className="flex min-h-[300px] lg:h-[480px]">
          <div className="w-full h-full overflow-hidden relative group">
            <img
              src={kindnessGrandmother}
              alt="Elderly woman and young girl representing community care"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
          </div>
        </AnimatedSection>

        {/* Right: Kindness Content */}
        <AnimatedSection animation="slide-in-right" duration="duration-1000" className="flex">
          <div className="bg-white flex flex-col justify-center px-10 xl:px-16 py-8 w-full">
          

            {/* Headline */}
            <AnimatedSection animation="slide-up" duration="duration-700">
              <h2 className="font-sans font-extrabold text-3xl md:text-4xl xl:text-5xl text-text-dark leading-tight mb-2">
                Every Act of
              </h2>
              <h2 className="font-sans font-extrabold text-3xl md:text-4xl xl:text-5xl text-secondary leading-tight mb-6">
                Kindness Matters
              </h2>
            </AnimatedSection>

            {/* Orange accent divider */}
            <AnimatedSection animation="slide-up" duration="duration-500" delay="delay-100">
              <div className="w-20 h-1.5 bg-secondary rounded-full mb-10" />
            </AnimatedSection>

            {/* Pillars row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {pillars.map((pillar, idx) => (
                <AnimatedSection
                  key={pillar.id}
                  animation="slide-up"
                  duration="duration-700"
                  delay={idx === 1 ? 'delay-100' : idx === 2 ? 'delay-200' : idx === 3 ? 'delay-300' : ''}
                >
                  <div className="flex flex-col items-center text-center group cursor-default select-none">
                    {/* Icon container */}
                    <div className="w-16 h-16 rounded-full bg-[#EAF2EC] text-primary flex items-center justify-center mb-3 shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-105 group-hover:shadow-md">
                      {pillar.icon}
                    </div>
                    <span className="font-sans font-black text-text-dark text-[13px] leading-snug">
                      {pillar.label}
                    </span>
                    <span className="font-sans text-text-muted text-[11px] leading-relaxed mt-0.5">
                      {pillar.sublabel}
                    </span>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {/* Donate Now CTA */}
            <AnimatedSection animation="slide-up" duration="duration-700" delay="delay-300" className="w-full">
              <div className="mt-10 flex justify-center lg:justify-start">
                <button
                  onClick={openDonateModal}
                  className="inline-flex items-center justify-center gap-2 font-sans font-bold uppercase tracking-widest px-10 py-4 bg-secondary hover:bg-secondary-hover text-white rounded-xl text-base transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-xl hover:shadow-secondary/30 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 cursor-pointer"
                >
                  Donate Now
                  <FaArrowRight className="w-4 h-4" />
                </button>
              </div>
            </AnimatedSection>
            
          </div>
        </AnimatedSection>

      </div>

    </section>
  );
};

export default VisionMission;
