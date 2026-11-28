import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { QuoteForm } from '../components/QuoteForm';
import { Phone, CheckCircle2 } from 'lucide-react';
import { COMPANY_PROFILE } from '../data/companyData';

export const QuotePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service') || 'ocean-freight';

  return (
    <div className="bg-[#F8FAFC] pt-16 sm:pt-20 min-h-screen">
      {/* Header */}
      <section className="bg-frytbox-gradient text-white py-10 sm:py-16 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.16),transparent_55%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#38BDF8] bg-[#2563EB]/15 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-[#3B82F6]/30 inline-block">
              Commercial Rate Desk
            </span>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-2.5 sm:mt-3 font-display text-white">
              Request a Logistics <span className="text-[#38BDF8]">Quotation</span>
            </h1>
            <p className="mt-2.5 sm:mt-4 text-xs sm:text-base text-slate-200 leading-relaxed font-normal">
              Get transparent spot or contract pricing for Air, Ocean, Road, Project Cargo, and Customs Clearance. Quotes are reviewed by specialists at our Bengaluru headquarters.
            </p>
          </div>
        </div>
      </section>

      {/* Main Quote Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Quote Form Container */}
          <div className="lg:col-span-8">
            <QuoteForm initialService={serviceParam} />
          </div>

          {/* Right Sidebar Benefits & Direct Contact */}
          <div className="lg:col-span-4 space-y-6">
            <div className="card-hover-pro bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-[#050608] font-display">
                What You Can Expect
              </h3>
              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-start space-x-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    <strong>2-Hour Response SLA:</strong> Fast turnaround on scheduled commercial routes.
                  </span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    <strong>Zero Hidden Fees:</strong> Itemized breakdown of Ocean/Air Freight, Drayage, and Customs filing fees.
                  </span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    <strong>Multi-Modal Optimization:</strong> Alternate route recommendations to save transit time or cost.
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Commercial Helpline */}
            <div className="bg-frytbox-gradient p-6 rounded-2xl text-white shadow-lg border border-white/10 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-semibold text-[#38BDF8]">
                <Phone className="h-4 w-4" />
                <span>Urgent or High-Volume Inquiries?</span>
              </div>
              <div className="text-sm font-bold">
                Call Our Freight Desk Directly
              </div>
              <div className="text-xl font-bold font-mono text-white">
                {COMPANY_PROFILE.headquarters.phone}
              </div>
              <div className="text-xs text-slate-300">
                Email:{' '}
                <a
                  href={`mailto:${COMPANY_PROFILE.headquarters.email}`}
                  className="text-[#38BDF8] font-semibold underline"
                >
                  {COMPANY_PROFILE.headquarters.email}
                </a>
              </div>
              <div className="text-[11px] text-slate-400 pt-2 border-t border-white/10">
                {COMPANY_PROFILE.headquarters.workingHours}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
