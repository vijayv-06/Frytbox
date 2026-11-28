import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Plane,
  Ship,
  Truck,
  Compass,
  FileCheck,
  Boxes,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/companyData';

export const ServicesPage: React.FC = () => {
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState<'all' | 'core' | 'specialized'>('all');
  const highlightedSlug = location.hash ? location.hash.replace('#', '') : '';

  useEffect(() => {
    if (location.hash) {
      setActiveFilter('all');
      const id = location.hash.replace('#', '');
      window.setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const filteredServices = SERVICES_DATA.filter((service) => {
    if (activeFilter === 'all') return true;
    return service.category === activeFilter;
  });

  const getIcon = (name: string) => {
    switch (name) {
      case 'Plane':
        return <Plane className="h-6 w-6" />;
      case 'Ship':
        return <Ship className="h-6 w-6" />;
      case 'Truck':
        return <Truck className="h-6 w-6" />;
      case 'Compass':
        return <Compass className="h-6 w-6" />;
      case 'FileCheck':
        return <FileCheck className="h-6 w-6" />;
      case 'Boxes':
        return <Boxes className="h-6 w-6" />;
      default:
        return <Ship className="h-6 w-6" />;
    }
  };

  return (
    <div className="bg-white pt-16 sm:pt-20 min-h-screen">
      {/* Services Header */}
      <section className="bg-frytbox-gradient text-white py-14 sm:py-20 relative overflow-hidden border-b border-white/15">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.16),transparent_55%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center space-x-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#38BDF8] bg-[#2563EB]/20 px-3.5 py-1.5 rounded-full border border-[#3B82F6]/35">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Integrated Freight Forwarding</span>
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mt-4 font-display text-white">
                Logistics <span className="text-[#38BDF8]">Services</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed font-normal">
                Tailored shipping solutions engineered across Air, Ocean, Inland Road, Heavy-Lift Project Cargo, Customs Brokerage, and Smart Warehousing.
              </p>
            </div>

            {/* Category Filter Controls */}
            <div className="flex flex-wrap items-center gap-2 bg-white/[0.08] backdrop-blur-md p-1.5 rounded-2xl border border-white/15 w-fit">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-[#2563EB] text-white shadow-md shadow-blue-600/30'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                All Services ({SERVICES_DATA.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('core')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeFilter === 'core'
                    ? 'bg-[#2563EB] text-white shadow-md shadow-blue-600/30'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Core Freight ({SERVICES_DATA.filter((s) => s.category === 'core').length})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('specialized')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeFilter === 'specialized'
                    ? 'bg-[#2563EB] text-white shadow-md shadow-blue-600/30'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Specialized ({SERVICES_DATA.filter((s) => s.category === 'specialized').length})
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Page Sequential Services Showcase (Professional Borders & Uncropped Full Images) */}
      <section className="py-12 sm:py-20 bg-white text-[#081226]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {filteredServices.map((service, index) => {
            const isHighlighted = highlightedSlug === service.slug;
            const isReversed = index % 2 === 1;

            return (
              <section
                key={service.id}
                id={service.slug}
                className={`scroll-mt-28 p-6 sm:p-8 lg:p-10 rounded-2xl border border-l-4 border-l-[#2563EB] transition-colors ${
                  isHighlighted
                    ? 'border-[#2563EB] bg-blue-50/30'
                    : 'border-slate-300/90 bg-white hover:border-[#2563EB]/70'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Full Uncropped Image Column */}
                  <div
                    className={`lg:col-span-5 space-y-4 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-md bg-slate-50">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-auto block"
                        loading="lazy"
                      />
                    </div>

                    {service.specifications && (
                      <div className="pt-1 space-y-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB] block">
                          Compliance & Standards
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {service.specifications.map((spec, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-[11px] font-medium border border-slate-200"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Full-Page Content Column */}
                  <div
                    className={`lg:col-span-7 space-y-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-start sm:items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#0C214E] to-[#2563EB] text-white flex items-center justify-center shadow-md shrink-0">
                        {getIcon(service.iconName)}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-mono font-bold text-[#2563EB]">
                            0{index + 1}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                            {service.category === 'core' ? 'Core Freight Mode' : 'Specialized Logistics'}
                          </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#060D1F] font-display leading-tight mt-0.5">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {service.fullDesc}
                    </p>

                    {/* Operational Features */}
                    <div className="pt-2 space-y-3">
                      <div className="flex items-center space-x-2">
                        <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
                        <span className="text-xs font-bold uppercase tracking-wider text-[#060D1F]">
                          Operational Features & Capabilities
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {service.features.map((feat, i) => (
                          <div key={i} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-700">
                            <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                            <span className="leading-snug">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Core Capabilities */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                      {service.capabilities.map((cap, i) => (
                        <div key={i} className="pt-2">
                          <h3 className="text-xs sm:text-sm font-bold text-[#060D1F] mb-1">
                            {cap.title}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {cap.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Action Bar */}
                    <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <Link
                        to={`/quote?service=${encodeURIComponent(service.id)}`}
                        className="px-6 py-3.5 bg-gradient-to-r from-[#0C214E] via-[#17408B] to-[#2563EB] hover:from-[#17408B] hover:to-[#3B82F6] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-blue-600/30 inline-flex items-center justify-center space-x-2 w-full sm:w-fit"
                      >
                        <span>Request {service.title} Rate</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>

                      <span className="text-xs font-semibold text-slate-500 text-center sm:text-right">
                        24/7 Commercial Desk SLA
                      </span>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </section>

      {/* Quote Banner */}
      <section className="py-14 sm:py-20 bg-frytbox-gradient text-white relative overflow-hidden border-t border-white/15">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(56,189,248,0.16),transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] bg-[#2563EB]/20 px-3 py-1 rounded-full border border-[#3B82F6]/35 inline-block mb-3">
              Direct Commercial Rate Desk
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-white">
              Ready to Optimize Your <span className="text-[#38BDF8]">Freight Logistics?</span>
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-200">
              Submit your cargo specifications for transparent, competitive rates across all modes.
            </p>
          </div>
          <Link
            to="/quote"
            className="px-8 py-4 bg-[#2563EB] hover:bg-[#3B82F6] text-white font-bold text-sm rounded-xl transition-all shadow-xl hover:shadow-blue-500/30 flex items-center justify-center space-x-2 shrink-0 w-full md:w-auto"
          >
            <span>Request Instant Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
