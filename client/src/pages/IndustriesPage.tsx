import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Cpu,
  Zap,
  Activity,
  Shield,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/companyData';

export const IndustriesPage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Cpu':
        return <Cpu className="h-7 w-7" />;
      case 'Zap':
        return <Zap className="h-7 w-7" />;
      case 'Activity':
        return <Activity className="h-7 w-7" />;
      case 'Shield':
        return <Shield className="h-7 w-7" />;
      default:
        return <Cpu className="h-7 w-7" />;
    }
  };

  return (
    <div className="bg-white pt-16 sm:pt-20">
      {/* Header */}
      <section className="bg-frytbox-gradient text-white py-14 sm:py-20 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.16),transparent_55%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] bg-[#2563EB]/15 px-3.5 py-1.5 rounded-full border border-[#3B82F6]/30 inline-block">
              Sector Specializations
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mt-4 font-display text-white">
              Industries We <span className="text-[#38BDF8]">Power</span>
            </h1>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed font-normal">
              Tailored logistics solutions designed to manage complex demands, streamline regulatory approvals, and make Supply Chains leaner and more agile.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Details with Line Border & Full Uncropped Images */}
      <section className="py-12 sm:py-20 bg-white text-[#081226]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {INDUSTRIES_DATA.map((industry, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={industry.id}
                id={industry.slug}
                className="scroll-mt-28 p-6 sm:p-8 lg:p-10 rounded-2xl border border-slate-300/90 border-l-4 border-l-[#2563EB] bg-white transition-colors hover:border-[#2563EB]/70"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
                  <div className={`lg:col-span-7 space-y-5 ${isEven ? 'lg:order-2' : ''}`}>
                    <div className="flex items-center space-x-3">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#0C214E] to-[#2563EB] text-white flex items-center justify-center shadow-sm border border-blue-900/20 shrink-0">
                        {getIcon(industry.iconName)}
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                          Industry Vertical
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#060D1F] font-display">
                          {industry.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm font-semibold text-[#2563EB]">
                      {industry.subtitle}
                    </p>

                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {industry.description}
                    </p>

                    {/* Sectors */}
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#060D1F] mb-2">
                        Sub-Sectors Handled
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {industry.sectors.map((sec, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-medium text-slate-800 border border-slate-200"
                          >
                            {sec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#060D1F] mb-1">
                        Operational Safeguards
                      </div>
                      {industry.highlights.map((hl, i) => (
                        <div key={i} className="flex items-start space-x-2 text-xs text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        to={`/quote?industry=${encodeURIComponent(industry.id)}`}
                        className="px-6 py-3 bg-gradient-to-r from-[#0C214E] to-[#2563EB] hover:from-[#17408B] hover:to-[#3B82F6] text-white text-xs font-bold rounded-xl transition-all shadow inline-flex items-center space-x-2"
                      >
                        <span>Request {industry.title} Quote</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Full Uncropped Industry Image */}
                  <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : ''}`}>
                    <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
                      <img
                        src={industry.image}
                        alt={industry.title}
                        className="w-full h-auto block"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
