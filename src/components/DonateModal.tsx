import React, { useState, useEffect, useRef } from 'react';
import { useDonate } from '../context/DonateContext';
import { FaTimes, FaSpinner, FaArrowRight, FaHeart } from 'react-icons/fa';
import child from "../assets/child.jpg";
import programsChildren from '../assets/programs_children.png';
import focusFood from '../assets/focus_food.png';
import focusMedicines from '../assets/focus_medicines.png';
import kindnessGrandmother from '../assets/kindness_grandmother.png';

// Utility to load Razorpay script dynamically
const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const DonateModal: React.FC = () => {
  const { isDonateOpen, closeDonateModal } = useDonate();

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    amount: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const modalRef = useRef<HTMLDivElement>(null);
  
  const [shouldRender, setShouldRender] = useState(isDonateOpen);
  const [animate, setAnimate] = useState(false);

  // Slideshow state
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: programsChildren,
      text: 'Guiding Youth Mentorship and guidance for young individuals.'
    },
    {
      image: focusFood,
      text: 'Providing nutrition support and healthy meals for children and families.'
    },
    {
      image: focusMedicines,
      text: 'Providing vital medical checkups and diagnostic healthcare camps.'
    },
    {
      image: kindnessGrandmother,
      text: 'Providing shelter, elder care, and critical medicines to abandoned seniors.'
    }
  ];

  // Rotate slides
  useEffect(() => {
    if (!isDonateOpen) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isDonateOpen]);

  // Sync isDonateOpen state with render & animation triggers
  useEffect(() => {
    if (isDonateOpen) {
      setShouldRender(true);
      const timer = setTimeout(() => setAnimate(true), 10);
      return () => clearTimeout(timer);
    } else {
      setAnimate(false);
      const timer = setTimeout(() => setShouldRender(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isDonateOpen]);

  // Disable scroll when modal is open
  useEffect(() => {
    if (isDonateOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDonateOpen]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDonateOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDonateOpen]);

  if (!shouldRender) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const cleanValue = name === 'contact' ? value.replace(/[^0-9]/g, '') : value;
    setFormData(prev => ({
      ...prev,
      [name]: cleanValue
    }));
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };



  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact number is required';
    } else {
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(formData.contact.trim())) {
        newErrors.contact = 'Enter a valid 10-digit contact number';
      }
    }
    
    const amtNum = parseFloat(formData.amount);
    if (!formData.amount) {
      newErrors.amount = 'Donation amount is required';
    } else if (isNaN(amtNum) || amtNum <= 0) {
      newErrors.amount = 'Donation amount must be positive';
    } 

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };



  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        setErrors({ amount: 'Failed to load payment gateway. Please check your connection and try again.' });
        setIsSubmitting(false);
        return;
      }

      // Format contact number: Razorpay standard checkout prefill expects "+{country_code}{number}" without spaces or dashes.
      // If no "+" prefix is present, default to "+91" (India country code)
      let contactNumber = formData.contact.replace(/[^0-9+]/g, '');
      if (contactNumber && !contactNumber.startsWith('+')) {
        if (contactNumber.startsWith('91') && contactNumber.length === 12) {
          contactNumber = '+' + contactNumber;
        } else {
          contactNumber = '+91' + contactNumber;
        }
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID ,
        amount: Math.round(parseFloat(formData.amount) * 100),
        currency: 'INR',
        name: 'Pasaydan Foundation',
        description: 'Donation to Pasaydan NGO',
        handler: function (response: any) {
          if (response && response.razorpay_payment_id) {
            console.log('Donation payment successful. ID:', response.razorpay_payment_id);
          }
          setIsSubmitting(false);
          setIsSuccess(true);
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: contactNumber,
        },
        theme: {
          color: '#1F5D42',
        },
        modal: {
          ondismiss: function () {
            setIsSubmitting(false);
          },
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error('Razorpay payment initialization failed:', err);
      setErrors({ amount: 'An error occurred while launching payment. Please try again.' });
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    closeDonateModal();
    // Reset modal state slightly after the exit transitions complete
    setTimeout(() => {
      setFormData({ name: '', email: '', contact: '', amount: '' });
      setErrors({});
      setIsSuccess(false);
      setIsSubmitting(false);
    }, 300);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      handleClose();
    }
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ease-out ${
        animate 
          ? 'opacity-100 pointer-events-auto backdrop-blur-[4px] bg-text-dark/60' 
          : 'opacity-0 pointer-events-none backdrop-blur-none bg-text-dark/0'
      }`}
      onClick={handleBackdropClick}
      aria-modal="true"
      role="dialog"
    >
      <div 
        ref={modalRef}
        className={`relative bg-white rounded-3xl w-full max-w-4xl shadow-2xl flex flex-col max-h-[95vh] overflow-hidden transition-all duration-300 ease-out transform ${
          animate 
            ? 'scale-100 opacity-100 translate-y-0' 
            : 'scale-95 opacity-0 translate-y-4'
        }`}
      >
        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 z-30"
          aria-label="Close modal"
        >
          <FaTimes className="w-5 h-5" />
        </button>

        {/* Modal Header Banner (Green background matching screenshot) */}
        <div className="bg-[#1F5D42] text-white pl-5 pr-14 py-5 md:px-8 md:py-6 flex items-center gap-3 sm:gap-4 relative z-10 shrink-0">
          <div className="w-16 h-16 sm:w-24 sm:h-24 overflow-hidden flex items-center justify-center rounded-xl shrink-0 select-none">
            <img src={child} alt="Pasaydan Supported Children" className="w-full h-full object-cover" />
          </div>
          <p className="font-sans text-xs sm:text-base md:text-lg font-medium leading-relaxed max-w-2xl text-white/95">
            Let's work together to build a more equitable and just society by supporting Pasaydan Foundation's mission.
          </p>
        </div>

        {/* Modal Scrollable Content Wrapper */}
        <div className="overflow-y-auto flex-grow bg-white">
          {!isSuccess ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 md:p-8">
              
              {/* Left Column: Form */}
              <div className="md:col-span-7 flex flex-col justify-between">
                <form onSubmit={handleProceedToPayment} className="flex flex-col gap-4 font-sans text-left">
                  <div className="mb-2">
                    <h4 className="text-lg font-bold text-text-dark font-serif">Donor Information</h4>
                    <p className="text-xs text-text-muted mt-0.5">Please provide your details to track this contribution.</p>
                  </div>

                  {/* Name Field */}
                  <div className="flex flex-col gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <label htmlFor="donate-name" className="text-xs font-bold text-text-dark uppercase tracking-wider">
                      Full Name <span className="text-secondary">*</span>
                    </label>
                    <input
                      id="donate-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#F8F7F4]/50 border font-medium text-text-dark placeholder:text-text-muted/65 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                        errors.name ? 'border-red-500 focus:border-red-500' : 'border-accent focus:border-primary'
                      }`}
                      disabled={isSubmitting}
                    />
                    {errors.name && (
                      <span className="text-xs font-semibold text-red-500 mt-0.5">{errors.name}</span>
                    )}
                  </div>

                  {/* Grid Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email Field */}
                    <div className="flex flex-col gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300 delay-75">
                      <label htmlFor="donate-email" className="text-xs font-bold text-text-dark uppercase tracking-wider">
                        Email Address <span className="text-secondary">*</span>
                      </label>
                      <input
                        id="donate-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="yourmail@gmail.com"
                        className={`w-full px-4 py-2.5 rounded-xl bg-[#F8F7F4]/50 border font-medium text-text-dark placeholder:text-text-muted/65 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                          errors.email ? 'border-red-500 focus:border-red-500' : 'border-accent focus:border-primary'
                        }`}
                        disabled={isSubmitting}
                      />
                      {errors.email && (
                        <span className="text-xs font-semibold text-red-500 mt-0.5">{errors.email}</span>
                      )}
                    </div>

                    {/* Contact Field */}
                    <div className="flex flex-col gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300 delay-100">
                      <label htmlFor="donate-contact" className="text-xs font-bold text-text-dark uppercase tracking-wider">
                        Contact Number <span className="text-secondary">*</span>
                      </label>
                      <input
                        id="donate-contact"
                        type="tel"
                        name="contact"
                        maxLength={10}
                        value={formData.contact}
                        onChange={handleInputChange}
                        placeholder="Your number"
                        className={`w-full px-4 py-2.5 rounded-xl bg-[#F8F7F4]/50 border font-medium text-text-dark placeholder:text-text-muted/65 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                          errors.contact ? 'border-red-500 focus:border-red-500' : 'border-accent focus:border-primary'
                        }`}
                        disabled={isSubmitting}
                      />
                      {errors.contact && (
                        <span className="text-xs font-semibold text-red-500 mt-0.5">{errors.contact}</span>
                      )}
                    </div>
                  </div>

                  {/* Amount Field */}
                  <div className="flex flex-col gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300 delay-150">
                    <label htmlFor="donate-amount" className="text-xs font-bold text-text-dark uppercase tracking-wider">
                      Donation Amount (INR) <span className="text-secondary">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-text-muted">
                        ₹
                      </span>
                      <input
                        id="donate-amount"
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleInputChange}
                        placeholder="Enter contribution amount"
                        
                        className={`w-full pl-8 pr-4 py-2.5 rounded-xl bg-[#F8F7F4]/50 border font-medium text-text-dark placeholder:text-text-muted/65 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                          errors.amount ? 'border-red-500 focus:border-red-500' : 'border-accent focus:border-primary'
                        }`}
                        disabled={isSubmitting}
                      />
                    </div>
                    {errors.amount && (
                      <span className="text-xs font-semibold text-red-500 mt-0.5">{errors.amount}</span>
                    )}
                  </div>

                  {/* Proceed Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-4 py-3.5 bg-primary hover:bg-primary-hover text-white font-bold uppercase tracking-wider rounded-xl shadow-md hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer select-none disabled:opacity-75 disabled:pointer-events-none"
                  >
                    {isSubmitting ? (
                      <>
                        <FaSpinner className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                        Opening Payment...
                      </>
                    ) : (
                      <>
                        Proceed to Payment
                        <FaArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
              
              {/* Right Column: Auto-Changing Slideshow */}
              <div className="hidden md:flex md:col-span-5 flex-col items-center justify-center border-l border-accent/40 pl-8 select-none">
                <div className="w-full flex flex-col items-center gap-4">
                  
                  {/* Aspect Ratio slide holder */}
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-accent">
                    {slides.map((slide, index) => (
                      <img 
                        key={index}
                        src={slide.image} 
                        alt="Pasaydan supported initiative" 
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1000ms] ease-in-out ${
                          index === currentSlide 
                            ? 'opacity-100 scale-100 rotate-0' 
                            : 'opacity-0 scale-95 rotate-1 pointer-events-none'
                        }`}
                        loading="lazy"
                      />
                    ))}
                  </div>

                  {/* Caption */}
                  <p className="font-sans text-sm font-semibold text-text-muted text-center leading-relaxed min-h-[44px] px-2 animate-in fade-in duration-500">
                    {slides[currentSlide].text}
                  </p>

                  {/* Navigation dots */}
                  <div className="flex items-center justify-center gap-2">
                    {slides.map((_, index) => (
                      <button 
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`transition-all duration-300 rounded-full h-2 ${
                          index === currentSlide ? 'bg-primary w-4' : 'bg-accent hover:bg-primary/45 w-2'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>

                </div>
              </div>
              
            </div>
          ) : (
            /* Success Receipt Card (Unchanged variables, styled premium) */
            <div className="flex flex-col items-center text-center pt-4 px-6 md:px-8 font-sans animate-in zoom-in-95 duration-500">
              {/* Heart and check animation icon */}
              <div className="w-14 h-14 rounded-full bg-[#eef5f1] text-[#1F5D42] flex items-center justify-center mb-2 relative select-none">
                <span className="absolute inset-0 rounded-full bg-primary/10 animate-ping duration-1000" />
                <FaHeart className="w-8 h-8 relative z-10 text-primary" />
              </div>

              <h3 className="font-serif font-black text-2xl md:text-3xl text-primary mb-2">
                Thank You, {formData.name}!
              </h3>
              <p className="text-text-muted text-sm max-w-sm mb-2 leading-relaxed">
                We have successfully received your request. Your contribution will empower families and support essential healthcare.
              </p>

              {/* Receipt details container */}
              <div className="w-full max-w-md bg-[#F8F7F4]/40 border border-accent rounded-2xl p-6 mb-4 text-left shadow-sm flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs font-bold text-text-muted border-b border-accent/60 pb-2 mb-1">
                  <span>DONATION RECEIPT</span>
                  <span className="text-secondary uppercase">Completed</span>
                </div>
                <div className="flex justify-between items-center text-sm font-medium text-text-dark">
                  <span className="text-text-muted">Donor Name:</span>
                  <span className="font-bold text-right text-text-dark">{formData.name}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-medium text-text-dark">
                  <span className="text-text-muted">Email:</span>
                  <span className="font-semibold text-right break-all max-w-[65%] text-text-dark">{formData.email}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-medium text-text-dark">
                  <span className="text-text-muted">Contact:</span>
                  <span className="font-semibold text-right text-text-dark">{formData.contact}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-medium text-text-dark border-t border-accent/60 pt-3 mt-1">
                  <span className="text-primary font-bold">Total Contribution:</span>
                  <span className="text-lg font-extrabold text-primary">₹{parseFloat(formData.amount).toLocaleString('en-IN')}</span>
                </div>
              </div>

              
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default DonateModal;
