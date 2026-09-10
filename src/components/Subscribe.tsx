import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import { FaCheck } from 'react-icons/fa';

export const Subscribe: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    const subject = encodeURIComponent("Newsletter Subscription Request");
    const body = encodeURIComponent(`Hello,\n\nI would like to subscribe to the Pasaydan Foundation newsletter.\n\nMy Email Address: ${email}\n\nThank you!`);
    window.location.href = `mailto:[]?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-10 md:py-12"
      style={{ background: 'linear-gradient(135deg, #B8C4E8 0%, #A9BCE0 50%, #C3CEEB 100%)' }}
    >
      {/* Subtle geometric decorations */}
      <div className="absolute top-0 left-0 w-40 h-40 rounded-full bg-white/10 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-56 h-56 rounded-full bg-white/8 translate-x-1/3 translate-y-1/3 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-white/5 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <AnimatedSection animation="slide-up" duration="duration-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">

            {/* Left: Heading */}
            <div className="flex-1 ">
              <h2 className="font-sans font-black text-[#1a1a2e] text-xl sm:text-2xl md:text-3xl leading-tight max-w-md text-center md:text-left">
                Stay up-to-date with our latest developments and work
              </h2>
            </div>

            {/* Right: Email Form */}
            <div className="flex-shrink-0 w-full md:w-auto">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto"
                aria-label="Newsletter subscription form"
              >
                <div className={`relative w-full sm:w-auto transition-all duration-300 ${focused ? 'shadow-lg shadow-[#1a1a2e]/15' : 'shadow-md'}`}>
                  <input
                    id="subscribe-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder="E-mail Address"
                    required
                    autoComplete="email"
                    className="w-full sm:w-80 px-5 py-3 rounded-lg bg-white border-2 border-transparent font-sans text-[15px] text-[#1a1a2e] placeholder:text-[#9aa3b8] outline-none transition-all duration-300 focus:border-[#3b5bdb] focus:ring-0"
                    aria-label="Email address for newsletter"
                  />
                </div>

                <button
                  id="subscribe-btn"
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 bg-[#3b5bdb] hover:bg-[#2f4cc7] active:bg-[#2440b0] text-white font-sans font-bold text-[15px] rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#3b5bdb]/40 active:translate-y-0 whitespace-nowrap select-none focus:outline-none focus:ring-2 focus:ring-[#3b5bdb] focus:ring-offset-2 focus:ring-offset-transparent flex items-center justify-center"
                >
                  {submitted ? (
                    <span className="flex items-center justify-center gap-2">
                      <FaCheck className="w-4 h-4" />
                      Subscribed!
                    </span>
                  ) : (
                    'Subscribe'
                  )}
                </button>
              </form>

              {/* Success message */}
              <div className={`mt-2 text-center sm:text-left text-[#1a1a2e]/80 text-sm font-sans font-medium transition-all duration-500 ${submitted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1 pointer-events-none'}`}>
                🎉 Thank you! You're now subscribed to our updates.
              </div>
            </div>

          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Subscribe;
