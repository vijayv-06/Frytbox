import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Zap, Activity, Shield, ArrowRight } from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/companyData';
import { StatsStrip } from './StatsStrip';

interface IndustriesSectionProps {
  compact?: boolean;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ compact = false }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Cpu':
        return <Cpu className="h-5 w-5" />;
      case 'Zap':
        return <Zap className="h-5 w-5" />;
      case 'Activity':
        return <Activity className="h-5 w-5" />;
      case 'Shield':
        return <Shield className="h-5 w-5" />;
      default:
        return <Cpu className="h-5 w-5" />;
    }
  };

  return (
    <section className="py-12 sm:py-20 bg-frytbox-gradient-vertical text-white relative overflow-hidden">
      {/* Subtle Blue Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.14),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
          <div className="inline-flex items-center space-x-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-2 bg-[#2563EB]/20 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-[#3B82F6]/35">
            <span>Industry Expertise</span>
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight font-display">
            Built for Mission-Critical Sectors
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed">
            Engineered logistics workflows tailored to strict regulatory, temperature, and security requirements.
          </p>
        </div>

        {/* Industry Cards Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? 'lg:grid-cols-4' : 'lg:grid-cols-2'} gap-6`}>
          {INDUSTRIES_DATA.map((industry) => (
            <div
              key={industry.id}
              className="group relative bg-frytbox-card backdrop-blur-md rounded-2xl border border-white/15 hover:border-[#38BDF8]/55 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 shadow-[0_14px_34px_-12px_rgba(6,13,31,0.75)] hover:shadow-[0_24px_46px_-14px_rgba(37,99,235,0.4)] flex flex-col justify-between"
            >
              {/* Top blue shimmer line on hover */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

              <div className={`relative ${compact ? 'h-44' : 'h-52'} overflow-hidden bg-[#060D1F]`}>
                <img
                  src={industry.image}
                  alt={industry.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060D1F] via-[#0B1D45]/50 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center space-x-2.5">
                  <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] group-hover:from-[#3B82F6] group-hover:to-[#2563EB] flex items-center justify-center text-white shadow-lg transition-all duration-300 group-hover:scale-105 shrink-0">
                    {getIcon(industry.iconName)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white font-display group-hover:text-[#38BDF8] transition-colors truncate">
                      {industry.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed">
                  {industry.subtitle}
                </p>

                {/* Sub-sectors (only if not compact) */}
                {!compact && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {industry.sectors.map((sector, i) => (
                      <span
                        key={i}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/[0.08] text-slate-100 border border-white/15"
                      >
                        {sector}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-3 border-t border-white/15">
                  <Link
                    to={`/industries#${industry.slug}`}
                    className="text-xs font-semibold text-[#38BDF8] group-hover:text-white inline-flex items-center space-x-1.5 transition-colors"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Animated StatsStrip embedded inside Industry Expertise section after cards */}
        <StatsStrip embedded />
      </div>
    </section>
  );
};
