import React from 'react';
import { Link } from 'react-router-dom';
import { HeroVideo } from '../components/HeroVideo';
import { ServicesSection } from '../components/ServicesSection';
import { IndustriesSection } from '../components/IndustriesSection';
import { COMPANY_PROFILE } from '../data/companyData';
import { CheckCircle2, ArrowRight, ShieldCheck, Globe, Handshake, Eye } from 'lucide-react';

export const Home: React.FC = () => {
  const getCoreValueIcon = (icon: string) => {
    switch (icon) {
      case 'Handshake':
        return <Handshake className="h-6 w-6" />;
      case 'Eye':
        return <Eye className="h-6 w-6" />;
      case 'ShieldCheck':
        return <ShieldCheck className="h-6 w-6" />;
      case 'Globe':
        return <Globe className="h-6 w-6" />;
      default:
        return <CheckCircle2 className="h-6 w-6" />;
    }
  };

  return (
    <div className="bg-white">
      {/* 1. Hero Section (Bottom-Aligned Content / Clear Loop Video on Desktop / Service Images on Mobile) */}
      <HeroVideo />

      {/* 2. Core Services Grid */}
      <ServicesSection compact={true} />

      {/* 3. Industry Sectors Overview + Embedded Animated StatsStrip */}
      <IndustriesSection compact={true} />

      {/* 4. Why FRYTBOX */}
      <section className="py-12 sm:py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-blue-50 px-3 sm:px-3.5 py-1 rounded-full border border-blue-200/70">
              The FRYTBOX Advantage
            </span>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-[#060D1F] tracking-tight mt-2 sm:mt-3 font-display">
              Why Global Shippers Partner With Us
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
              Driven by an unwavering commitment to operational excellence, transparent pricing, and dependable delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {COMPANY_PROFILE.coreValues.map((val, idx) => (
              <div
                key={idx}
                className="group relative card-hover-pro bg-[#F8FAFC] p-5 sm:p-6 rounded-2xl border border-slate-200/80 hover:bg-white overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0C214E] via-[#2563EB] to-[#38BDF8] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-[#0C214E] to-[#17408B] group-hover:from-[#2563EB] group-hover:to-[#3B82F6] text-[#38BDF8] group-hover:text-white flex items-center justify-center mb-4 sm:mb-5 shadow-sm transition-all duration-300 group-hover:scale-105">
                  {getCoreValueIcon(val.icon)}
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#060D1F] group-hover:text-[#2563EB] transition-colors mb-1.5 sm:mb-2 font-display">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Corporate Call to Action */}
      <section className="py-12 sm:py-16 bg-frytbox-gradient text-white relative overflow-hidden border-t border-white/15">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(56,189,248,0.16),transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display text-white">
              Ready to Move Your <span className="text-[#38BDF8]">Business Forward?</span>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-200 max-w-lg leading-relaxed">
              Connect with our commercial operations team for tailored freight rates and strategic logistics advisory.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0 w-full md:w-auto">
            <Link
              to="/quote"
              className="px-6 sm:px-7 py-3 sm:py-3.5 bg-[#2563EB] hover:bg-[#3B82F6] text-white font-semibold text-xs sm:text-sm rounded-xl transition-all shadow-lg hover:shadow-blue-500/30 border border-white/20 flex items-center justify-center space-x-2"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="px-5 sm:px-6 py-3 sm:py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold text-xs sm:text-sm rounded-xl border border-white/25 transition-all text-center"
            >
              <span>Contact Bengaluru HQ</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
