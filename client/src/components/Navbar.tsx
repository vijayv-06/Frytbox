import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronRight,
  Plane,
  Ship,
  Truck,
  Compass,
  FileCheck,
  Boxes,
  ArrowRight,
  ShieldCheck,
  Home,
  Building2,
  Phone,
  Mail,
  Sparkles,
} from 'lucide-react';
import { SERVICES_DATA, INDUSTRIES_DATA, COMPANY_PROFILE } from '../data/companyData';

const dropdownPanelVariants = {
  hidden: {
    opacity: 0,
    y: -10,
    scale: 0.98,
    transition: { duration: 0.16, ease: 'easeIn' as const },
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.22,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      when: 'beforeChildren' as const,
      staggerChildren: 0.055,
      delayChildren: 0.03,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.98,
    transition: { duration: 0.15, ease: 'easeIn' as const },
  },
};

const dropdownItemVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.24,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [industriesDropdown, setIndustriesDropdown] = useState(false);

  const location = useLocation();
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const industriesDropdownRef = useRef<HTMLDivElement>(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on page route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setMobileIndustriesOpen(false);
    setServicesDropdown(false);
    setIndustriesDropdown(false);
  }, [location.pathname, location.hash]);

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle clicks outside desktop dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(event.target as Node)
      ) {
        setServicesDropdown(false);
      }
      if (
        industriesDropdownRef.current &&
        !industriesDropdownRef.current.contains(event.target as Node)
      ) {
        setIndustriesDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setServicesDropdown(false);
        setIndustriesDropdown(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleServicesClick = () => {
    setServicesDropdown((prev) => !prev);
    setIndustriesDropdown(false);
  };

  const handleIndustriesClick = () => {
    setIndustriesDropdown((prev) => !prev);
    setServicesDropdown(false);
  };

  const getServiceIcon = (name: string, className = 'h-5 w-5') => {
    switch (name) {
      case 'Plane':
        return <Plane className={className} />;
      case 'Ship':
        return <Ship className={className} />;
      case 'Truck':
        return <Truck className={className} />;
      case 'Compass':
        return <Compass className={className} />;
      case 'FileCheck':
        return <FileCheck className={className} />;
      case 'Boxes':
        return <Boxes className={className} />;
      default:
        return <ShieldCheck className={className} />;
    }
  };

  const isLinkActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const getDesktopNavLinkClass = (path: string, isDropdownOpen = false) => {
    const active = isLinkActive(path) || isDropdownOpen;
    if (active) {
      return isScrolled
        ? 'bg-gradient-to-r from-[#0C214E] to-[#17408B] text-white font-semibold border border-[#2563EB]/45 shadow-[0_4px_14px_rgba(37,99,235,0.22)] px-3.5 py-1.5 rounded-lg text-sm transition-all duration-200'
        : 'bg-white/15 text-white font-semibold backdrop-blur-md border border-[#38BDF8]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] px-3.5 py-1.5 rounded-lg text-sm transition-all duration-200';
    }
    return isScrolled
      ? 'text-slate-700 hover:text-[#090D16] hover:bg-slate-900/6 border border-transparent hover:border-slate-900/10 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200'
      : 'text-slate-100 hover:text-white hover:bg-white/12 border border-transparent hover:border-white/20 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200';
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          mobileMenuOpen
            ? 'glass-mobile-drawer border-b border-white/15 py-3'
            : isScrolled
            ? 'glass-nav-light border-b border-slate-900/10 py-2.5 sm:py-3'
            : 'glass-nav-dark border-b border-white/15 py-3 sm:py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="flex items-center space-x-3 group shrink-0"
            >
              <div className="px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] flex flex-col items-center justify-center border border-white/60 transition-transform duration-200 group-hover:scale-[1.02]">
                <img
                  src={`${import.meta.env.BASE_URL}frytbox-logo.png`}
                  alt="FRYTBOX Worldwide Logistics"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
              <Link to="/" className={getDesktopNavLinkClass('/')}>
                Home
              </Link>

              {/* Services Click-Triggered Dropdown */}
              <div ref={servicesDropdownRef} className="relative">
                <button
                  type="button"
                  onClick={handleServicesClick}
                  className={`${getDesktopNavLinkClass('/services', servicesDropdown)} inline-flex items-center space-x-1 cursor-pointer select-none`}
                  aria-expanded={servicesDropdown}
                  aria-haspopup="true"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 ml-0.5 opacity-85 transition-transform duration-200 ${
                      servicesDropdown ? 'rotate-180 text-[#38BDF8]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {servicesDropdown && (
                    <motion.div
                      key="services-dropdown"
                      variants={dropdownPanelVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute left-0 top-full pt-3 w-[580px] xl:w-[650px] max-w-[calc(100vw-2rem)] z-50 origin-top-left"
                    >
                      <div className="glass-dropdown rounded-2xl border border-white/15 p-5 grid grid-cols-2 gap-3">
                        {SERVICES_DATA.map((service) => (
                          <motion.div key={service.id} variants={dropdownItemVariants}>
                            <Link
                              to={`/services#${service.slug}`}
                              onClick={() => setServicesDropdown(false)}
                              className="flex items-start space-x-3 p-3 rounded-xl bg-white/[0.04] hover:bg-[#2563EB]/15 border border-white/10 hover:border-[#3B82F6]/45 transition-all duration-200 group cursor-pointer shadow-sm hover:shadow-[0_8px_20px_-6px_rgba(37,99,235,0.35)]"
                            >
                              <div className="p-2.5 rounded-xl bg-[#2563EB]/15 text-[#38BDF8] border border-[#3B82F6]/25 group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-all duration-200 shrink-0">
                                {getServiceIcon(service.iconName, 'h-5 w-5')}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-bold text-white group-hover:text-[#38BDF8] transition-colors truncate flex items-center justify-between gap-1">
                                  <span className="truncate">{service.title}</span>
                                  <ChevronRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0 text-[#38BDF8]" />
                                </div>
                                <div className="text-xs text-slate-400 group-hover:text-slate-200 line-clamp-1 mt-0.5 transition-colors">
                                  {service.shortDesc}
                                </div>
                              </div>
                            </Link>
                          </motion.div>
                        ))}
                        <motion.div
                          variants={dropdownItemVariants}
                          className="col-span-2 pt-3 border-t border-white/10 flex justify-between items-center text-xs"
                        >
                          <span className="text-slate-400 font-medium">
                            Multimodal freight forwarding engineered for speed and reliability.
                          </span>
                          <Link
                            to="/services"
                            onClick={() => setServicesDropdown(false)}
                            className="text-[#38BDF8] font-bold hover:text-white inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB]/15 hover:bg-[#2563EB] border border-[#3B82F6]/30 transition-all"
                          >
                            <span>All 6 Services</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Industries Click-Triggered Dropdown */}
              <div ref={industriesDropdownRef} className="relative">
                <button
                  type="button"
                  onClick={handleIndustriesClick}
                  className={`${getDesktopNavLinkClass('/industries', industriesDropdown)} inline-flex items-center space-x-1 cursor-pointer select-none`}
                  aria-expanded={industriesDropdown}
                  aria-haspopup="true"
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`h-4 w-4 ml-0.5 opacity-85 transition-transform duration-200 ${
                      industriesDropdown ? 'rotate-180 text-[#38BDF8]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {industriesDropdown && (
                    <motion.div
                      key="industries-dropdown"
                      variants={dropdownPanelVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute left-0 top-full pt-3 w-[420px] xl:w-[450px] max-w-[calc(100vw-2rem)] z-50 origin-top-left"
                    >
                      <div className="glass-dropdown rounded-2xl border border-white/15 p-4 space-y-2">
                        <motion.div
                          variants={dropdownItemVariants}
                          className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8] px-3 pt-1"
                        >
                          Target Industry Solutions
                        </motion.div>
                        {INDUSTRIES_DATA.map((industry) => (
                          <motion.div key={industry.id} variants={dropdownItemVariants}>
                            <Link
                              to={`/industries#${industry.slug}`}
                              onClick={() => setIndustriesDropdown(false)}
                              className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] hover:bg-[#2563EB]/15 border border-white/10 hover:border-[#3B82F6]/45 transition-all duration-200 group cursor-pointer"
                            >
                              <div className="min-w-0 pr-2">
                                <div className="text-sm font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                                  {industry.title}
                                </div>
                                <div className="text-xs text-slate-400 group-hover:text-slate-200 line-clamp-1 mt-0.5 transition-colors">
                                  {industry.subtitle}
                                </div>
                              </div>
                              <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-[#38BDF8] group-hover:translate-x-1 transition-all shrink-0" />
                            </Link>
                          </motion.div>
                        ))}
                        <motion.div
                          variants={dropdownItemVariants}
                          className="pt-2 border-t border-white/10 flex justify-end"
                        >
                          <Link
                            to="/industries"
                            onClick={() => setIndustriesDropdown(false)}
                            className="text-xs text-[#38BDF8] font-bold hover:text-white inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB]/15 hover:bg-[#2563EB] border border-[#3B82F6]/30 transition-all"
                          >
                            <span>Explore All Specialized Sectors</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/about" className={getDesktopNavLinkClass('/about')}>
                About Us
              </Link>

              <Link to="/contact" className={getDesktopNavLinkClass('/contact')}>
                Contact
              </Link>
            </nav>

            {/* Desktop Right Actions: Commercial Hotline + Primary Quote CTA */}
            <div className="hidden lg:flex items-center space-x-3">
              <a
                href={`tel:${COMPANY_PROFILE.headquarters.phone.replace(/[^0-9+]/g, '')}`}
                className={`hidden xl:inline-flex items-center space-x-2 text-xs font-semibold px-3 py-2 rounded-lg transition-all duration-200 ${
                  isScrolled
                    ? 'text-slate-700 hover:text-[#090D16] hover:bg-slate-900/6'
                    : 'text-slate-100 hover:text-white hover:bg-white/12'
                }`}
                title="Direct Commercial Operations Desk"
              >
                <Phone className={`h-3.5 w-3.5 ${isScrolled ? 'text-[#2563EB]' : 'text-[#38BDF8]'}`} />
                <span>{COMPANY_PROFILE.headquarters.phone}</span>
              </a>

              <Link
                to="/quote"
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#3B82F6] hover:to-[#2563EB] transition-all duration-200 shadow-md hover:shadow-blue-600/35 border border-white/15 flex items-center space-x-1.5 active:scale-95"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Mobile Header Right: Quote Action Pill + Animated Hamburger Toggle */}
            <div className="flex lg:hidden items-center space-x-2.5">
              <Link
                to="/quote"
                onClick={closeMobileMenu}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#3B82F6] hover:to-[#2563EB] border border-white/15 shadow-sm flex items-center space-x-1 active:scale-95 transition-all"
              >
                <span>Quote</span>
                <ArrowRight className="h-3 w-3" />
              </Link>

              {/* Modern Animated 3-Bar Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`relative w-10 h-10 rounded-xl flex flex-col items-center justify-center space-y-1.5 transition-all duration-300 ${
                  mobileMenuOpen
                    ? 'bg-white/15 text-white border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                    : isScrolled
                    ? 'bg-slate-900/8 text-[#090D16] border border-slate-900/15 hover:bg-slate-900/12'
                    : 'bg-white/12 text-white backdrop-blur-md border border-white/20 hover:bg-white/20'
                }`}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <span
                  className={`w-5 h-0.5 rounded-full transition-all duration-300 ease-in-out ${
                    mobileMenuOpen
                      ? 'rotate-45 translate-y-2 bg-white'
                      : isScrolled
                      ? 'bg-[#090D16]'
                      : 'bg-white'
                  }`}
                />
                <span
                  className={`w-5 h-0.5 rounded-full transition-all duration-200 ease-in-out ${
                    mobileMenuOpen
                      ? 'opacity-0 scale-x-0 bg-white'
                      : isScrolled
                      ? 'bg-[#090D16]'
                      : 'bg-white'
                  }`}
                />
                <span
                  className={`w-5 h-0.5 rounded-full transition-all duration-300 ease-in-out ${
                    mobileMenuOpen
                      ? '-rotate-45 -translate-y-2 bg-white'
                      : isScrolled
                      ? 'bg-[#090D16]'
                      : 'bg-white'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Sleek Black + Blue Mobile Navigation Drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileMenuOpen
              ? 'max-h-[calc(100vh-64px)] opacity-100 translate-y-0 visible border-t border-white/15'
              : 'max-h-0 opacity-0 -translate-y-2 invisible pointer-events-none border-t border-transparent'
          }`}
          aria-hidden={!mobileMenuOpen}
        >
          <div className="glass-mobile-drawer text-white max-h-[calc(100vh-64px)] overflow-y-auto">
            <div className="px-4 sm:px-6 pt-5 pb-8 space-y-4">
              {/* Primary Navigation Cards */}
              <div className="space-y-2">
                {/* Home */}
                <Link
                  to="/"
                  onClick={closeMobileMenu}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl border transition-all duration-200 ${
                    location.pathname === '/'
                      ? 'bg-[#2563EB]/20 text-white font-semibold border-[#3B82F6]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]'
                      : 'glass-mobile-card text-slate-100 hover:text-white hover:bg-white/10 border-white/10 font-medium'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="p-2 rounded-lg bg-[#2563EB]/20 border border-[#3B82F6]/30 text-[#38BDF8]">
                      <Home className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold tracking-tight">Home</div>
                      <div className="text-[11px] text-slate-400">
                        Global freight network and headquarters
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-white/60" />
                </Link>

                {/* Services with On-Click Staggered Accordion */}
                <div className="rounded-xl glass-mobile-card border border-white/10 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    aria-expanded={mobileServicesOpen}
                    className={`w-full flex items-center justify-between px-4 py-3.5 transition-all duration-200 ${
                      location.pathname.startsWith('/services') || mobileServicesOpen
                        ? 'bg-[#2563EB]/18 text-white font-semibold'
                        : 'text-slate-100 hover:text-white hover:bg-white/10 font-medium'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="p-2 rounded-lg bg-[#2563EB]/20 border border-[#3B82F6]/30 text-[#38BDF8]">
                        <Boxes className="h-4 w-4" />
                      </div>
                      <div className="text-left">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-semibold tracking-tight">
                            Logistics Services
                          </span>
                          <span className="text-[10px] font-bold bg-[#2563EB]/25 text-[#38BDF8] px-2 py-0.5 rounded-full border border-[#3B82F6]/30">
                            6 Modes
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400">
                          Air, Ocean, Road, Customs, and FTWZ
                        </div>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-white/75 transition-transform duration-300 ${
                        mobileServicesOpen ? 'rotate-180 text-[#38BDF8]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial="hidden"
                          animate="visible"
                          variants={{
                            hidden: {},
                            visible: { transition: { staggerChildren: 0.05 } },
                          }}
                          className="px-3 pb-3 pt-2 space-y-2.5 border-t border-white/10"
                        >
                          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2">
                            {SERVICES_DATA.map((service) => (
                              <motion.div key={service.id} variants={dropdownItemVariants}>
                                <Link
                                  to={`/services#${service.slug}`}
                                  onClick={closeMobileMenu}
                                  className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-[#2563EB]/20 border border-white/10 hover:border-[#3B82F6]/40 transition-all flex flex-col justify-between group active:scale-95 h-full"
                                >
                                  <div className="p-1.5 rounded-lg bg-[#2563EB]/20 text-[#38BDF8] w-fit mb-1.5 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                                    {getServiceIcon(service.iconName, 'h-4 w-4')}
                                  </div>
                                  <div className="text-xs font-bold text-white line-clamp-1">
                                    {service.title}
                                  </div>
                                  <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                                    {service.shortDesc}
                                  </div>
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                          <Link
                            to="/services"
                            onClick={closeMobileMenu}
                            className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#38BDF8] hover:text-white hover:underline px-1.5 py-1 transition-colors"
                          >
                            <span>View Complete Service Breakdown</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Industries with On-Click Staggered Accordion */}
                <div className="rounded-xl glass-mobile-card border border-white/10 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileIndustriesOpen(!mobileIndustriesOpen)}
                    aria-expanded={mobileIndustriesOpen}
                    className={`w-full flex items-center justify-between px-4 py-3.5 transition-all duration-200 ${
                      location.pathname.startsWith('/industries') || mobileIndustriesOpen
                        ? 'bg-[#2563EB]/18 text-white font-semibold'
                        : 'text-slate-100 hover:text-white hover:bg-white/10 font-medium'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="p-2 rounded-lg bg-[#2563EB]/20 border border-[#3B82F6]/30 text-[#38BDF8]">
                        <Compass className="h-4 w-4" />
                      </div>
                      <div className="text-left">
                        <span className="text-sm font-semibold tracking-tight">
                          Industries & Sectors
                        </span>
                        <div className="text-[11px] text-slate-400">
                          Tailored vertical supply chains
                        </div>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-white/75 transition-transform duration-300 ${
                        mobileIndustriesOpen ? 'rotate-180 text-[#38BDF8]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {mobileIndustriesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial="hidden"
                          animate="visible"
                          variants={{
                            hidden: {},
                            visible: { transition: { staggerChildren: 0.05 } },
                          }}
                          className="px-3 pb-3 pt-2 space-y-2.5 border-t border-white/10"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {INDUSTRIES_DATA.map((industry) => (
                              <motion.div key={industry.id} variants={dropdownItemVariants}>
                                <Link
                                  to={`/industries#${industry.slug}`}
                                  onClick={closeMobileMenu}
                                  className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-[#2563EB]/20 border border-white/10 hover:border-[#3B82F6]/40 text-xs font-medium text-slate-100 hover:text-white flex items-center space-x-2 transition-all active:scale-95"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shrink-0" />
                                  <span className="truncate">{industry.title}</span>
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                          <Link
                            to="/industries"
                            onClick={closeMobileMenu}
                            className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#38BDF8] hover:text-white hover:underline px-1.5 py-1 transition-colors"
                          >
                            <span>Explore All Industry Solutions</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* About Us */}
                <Link
                  to="/about"
                  onClick={closeMobileMenu}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl border transition-all duration-200 ${
                    location.pathname === '/about'
                      ? 'bg-[#2563EB]/20 text-white font-semibold border-[#3B82F6]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]'
                      : 'glass-mobile-card text-slate-100 hover:text-white hover:bg-white/10 border-white/10 font-medium'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="p-2 rounded-lg bg-[#2563EB]/20 border border-[#3B82F6]/30 text-[#38BDF8]">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold tracking-tight">About Us</div>
                      <div className="text-[11px] text-slate-400">
                        Corporate leadership and global footprint
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-white/60" />
                </Link>

                {/* Contact */}
                <Link
                  to="/contact"
                  onClick={closeMobileMenu}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl border transition-all duration-200 ${
                    location.pathname === '/contact'
                      ? 'bg-[#2563EB]/20 text-white font-semibold border-[#3B82F6]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]'
                      : 'glass-mobile-card text-slate-100 hover:text-white hover:bg-white/10 border-white/10 font-medium'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="p-2 rounded-lg bg-[#2563EB]/20 border border-[#3B82F6]/30 text-[#38BDF8]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold tracking-tight">Contact & Support</div>
                      <div className="text-[11px] text-slate-400">
                        24/7 Operations Desk • Bengaluru HQ
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-white/60" />
                </Link>
              </div>

              {/* Action Button */}
              <div className="pt-1">
                <Link
                  to="/quote"
                  onClick={closeMobileMenu}
                  className="w-full py-3.5 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#3B82F6] hover:to-[#2563EB] border border-white/20 flex items-center justify-center space-x-2.5 shadow-xl shadow-black/50 transition-all active:scale-[0.98]"
                >
                  <Sparkles className="h-4 w-4 text-blue-100" />
                  <span>Request Instant Freight Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Certifications and Compliance Banner */}
              <div className="pt-3 border-t border-white/10 text-center text-[10px] text-slate-400 tracking-wider uppercase font-semibold flex items-center justify-center space-x-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>IATA CARGO • FIATA • FMC COMPLIANT • AEO CERTIFIED</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Backdrop overlay when mobile menu is active */}
      <div
        className={`fixed inset-0 top-[60px] bg-black/75 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMobileMenu}
        aria-hidden={!mobileMenuOpen}
      />
    </>
  );
};
