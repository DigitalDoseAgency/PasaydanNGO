import React from 'react';
import LOGO from '../assets/LOGO.png';
import { useDonate } from '../context/DonateContext';
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const quickLinks = [
  { label: 'About Us', href: '#aboutus' },
  { label: 'Who We Serve', href: '#whatwedo' },
  { label: 'Our Impact', href: '#impact' },
  { label: 'Our Programs', href: '#programs' },
  { label: 'Our Vision', href: '#vision-mission' },
  { label: 'Donate Now', href: '#donate' },
];

export const Footer: React.FC = () => {
  const { openDonateModal } = useDonate();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === '#donate') {
      openDonateModal();
      return;
    }
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1A4D36] text-white">

      {/* ── Main footer body ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0">

        {/* ── Column 1: Brand ── */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left pr-0 md:pr-12 md:border-r border-white/25">

          {/* Logo + Name */}
          <div className="flex items-center justify-center md:justify-start mb-4">
            <div className="w-15 h-15 shrink-0 flex items-center justify-center overflow-hidden">
              <img src={LOGO} alt="Pasaydan Logo" className=" object-contain" />
            </div>
            <div className="flex flex-col leading-none text-left">
              <span className="font-serif font-black text-xl tracking-widest text-white uppercase">PASAYDAN</span>
              <span className="font-sans text-[10px] tracking-[0.25em] text-secondary font-bold uppercase mt-0.5">FOUNDATION</span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/50 md:bg-white/25 mb-5" />

          {/* Tagline */}
          <p className="font-sans text-base text-white/70 leading-relaxed mb-7">
            Committed to providing healthcare, food, medicines and support to underprivileged communities
          </p>

          {/* Social Icons */}
          <div className="flex items-center justify-center md:justify-start gap-4">
            {/* Facebook */}
            <a href="https://www.facebook.com/profile.php?id=61590707224322" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
              className="w-9 h-9 rounded-md border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-secondary hover:bg-secondary/10 transition-all duration-300">
              <FaFacebookF className="w-4 h-4" />
            </a>
            {/* Instagram */}
            <a href="https://www.instagram.com/pasaydanfoundationorg519/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="w-9 h-9 rounded-md border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-secondary hover:bg-secondary/10 transition-all duration-300">
              <FaInstagram className="w-4 h-4" />
            </a>
            {/* YouTube */}
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"
              className="w-9 h-9 rounded-md border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-secondary hover:bg-secondary/10 transition-all duration-300">
              <FaYoutube className="w-4 h-4" />
            </a>
            {/* LinkedIn */}
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="w-9 h-9 rounded-md border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-secondary hover:bg-secondary/10 transition-all duration-300">
              <FaLinkedinIn className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* ── Column 2: Quick Links ── */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left px-0 md:px-12 md:border-r border-white/25">
          <h4 className="font-sans font-black text-base tracking-widest uppercase text-white mb-6">
            Quick Links
          </h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 w-full max-md:px-6 md:flex md:flex-col">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href} 
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-base text-white/70 hover:text-secondary transition-colors duration-200 flex items-center justify-start   gap-2 group"
                >
                  <span className="w-1 h-1 rounded-full bg-secondary/50 group-hover:bg-secondary transition-colors duration-200 shrink-0" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Column 3: Contact Us ── */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left pl-0 md:pl-12">
          <h4 className="font-sans font-black text-base tracking-widest uppercase text-white mb-6">
            Contact Us
          </h4>
          <ul className="flex flex-col gap-5 w-full max-md:px-5 text-sm">

            {/* Address */}
            <li className="flex flex-row items-start gap-3 text-left ">
              <span className="shrink-0 mt-1.5 text-secondary">
                <FaMapMarkerAlt className="w-5 h-5" />
              </span>
              <div className="font-sans text-base leading-relaxed text-left">
                <span className="font-bold text-white block">Pasaydan Foundation</span>
                <span className="text-white/65">Ghatkopar, West Mumbai 400086</span><br />
                <span className="text-white/65">Near Jagruti Metro Station</span>
              </div>
            </li>

            {/* Phone */}
            <li className="flex flex-row items-center gap-3">
              <span className="shrink-0 text-secondary">
                <FaPhoneAlt className="w-5 h-5" />
              </span>
              <a href="tel:+919324429442" className="font-sans text-base text-white/70 hover:text-secondary transition-colors duration-200 text-left">
                +91 9324429442
              </a>
            </li>

            {/* Email */}
            <li className="flex flex-row items-center gap-3">
              <span className="shrink-0 text-secondary">
                <FaEnvelope className="w-5 h-5" />
              </span>
              <a href="mailto:info@pasaydanfoundation.org" className="font-sans text-base text-white/70 hover:text-secondary transition-colors duration-200 break-all text-left">
                info@pasaydanfoundation.org
              </a>
            </li>

          </ul>
        </div>

      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/50 md:border-white/25 mx-8">
        <div className="max-w-7xl mx-auto md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-base text-white/50 text-center md:text-left">
            &copy; {new Date().getFullYear()} Pasaydan Foundation. All Rights Reserved
          </p>
          <p className="font-sans text-base text-white/50 text-center md:text-right">
           Design & Developed by <span className="text-secondary font-bold">DigitalDose</span>
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
