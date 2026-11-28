import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plane,
  Ship,
  Truck,
  Compass,
  FileCheck,
  Boxes,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/companyData';

interface ServicesSectionProps {
  compact?: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ compact = false }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'core' | 'specialized'>('all');

  const displayedServices = compact
    ? SERVICES_DATA.slice(0, 4)
    : SERVICES_DATA.filter((service) => {
        if (activeTab === 'all') return true;
        return service.category === activeTab;
      });

  const getIcon = (name: string) => {
    switch (name) {
      case 'Plane':
        return <Plane className="h-5 w-5" />;
      case 'Ship':
        return <Ship className="h-5 w-5" />;
      case 'Truck':
        return <Truck className="h-5 w-5" />;
      case 'Compass':
        return <Compass className="h-5 w-5" />;
      case 'FileCheck':
        return <FileCheck className="h-5 w-5" />;
      case 'Boxes':
        return <Boxes className="h-5 w-5" />;
      default:
        return <Ship className="h-5 w-5" />;
    }
  };

  return (
    <section className="py-12 sm:py-20 bg-white text-[#081226]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-1.5 sm:mb-2">
              <span>Comprehensive Logistics Solutions</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-[#060D1F] tracking-tight font-display">
              End-to-End Freight Forwarding
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-600 max-w-xl leading-relaxed">
              Streamlining international shipping through integrated Air, Ocean, Road, Project Cargo, and Customs Clearance.
            </p>
          </div>

          {/* Right Header Action / Filter Tabs */}
          {compact ? (
            <Link
              to="/services"
              className="mt-4 md:mt-0 inline-flex items-center space-x-1.5 text-xs font-bold text-white bg-gradient-to-r from-[#0C214E] to-[#2563EB] hover:from-[#17408B] hover:to-[#3B82F6] px-4 py-2.5 rounded-xl transition-all w-fit shadow-sm"
            >
              <span>View All 6 Services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <div className="mt-6 md:mt-0 flex items-center bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'all'
                    ? 'bg-gradient-to-r from-[#0C214E] to-[#2563EB] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#060D1F]'
                }`}
              >
                All Services
              </button>
              <button
                onClick={() => setActiveTab('core')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'core'
                    ? 'bg-gradient-to-r from-[#0C214E] to-[#2563EB] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#060D1F]'
                }`}
              >
                Core Freight
              </button>
              <button
                onClick={() => setActiveTab('specialized')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'specialized'
                    ? 'bg-gradient-to-r from-[#0C214E] to-[#2563EB] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#060D1F]'
                }`}
              >
                Specialized
              </button>
            </div>
          )}
        </div>

        {/* Services Cards Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-6`}>
          {displayedServices.map((service) => (
            <div
              key={service.id}
              className="group relative card-hover-pro bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
            >
              {/* Subtle top blue accent line on hover */}
              <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0C214E] via-[#2563EB] to-[#38BDF8] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-20" />

              {/* Card Image */}
              <div className={`relative ${compact ? 'h-44' : 'h-48'} overflow-hidden bg-[#060D1F]`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060D1F]/85 via-[#0C214E]/25 to-transparent" />
                <div className="absolute bottom-3 left-4 flex items-center space-x-2 text-white">
                  <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] group-hover:from-[#3B82F6] group-hover:to-[#2563EB] flex items-center justify-center text-white shadow-lg transition-all duration-300 group-hover:scale-105">
                    {getIcon(service.iconName)}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#060D1F] group-hover:text-[#2563EB] transition-colors font-display">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {!compact && (
                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                      {service.features.slice(0, 2).map((feat, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xs text-slate-600">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/services#${service.slug}`}
                    className="text-xs font-semibold text-[#0C214E] group-hover:text-[#2563EB] inline-flex items-center space-x-1 transition-colors"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    to={`/quote?service=${encodeURIComponent(service.id)}`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#0C214E] to-[#17408B] text-white hover:from-[#2563EB] hover:to-[#3B82F6] transition-all"
                  >
                    Quote
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
