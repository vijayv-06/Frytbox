import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface StatItem {
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  caption: string;
}

const STATS_ITEMS: StatItem[] = [
  {
    target: 120,
    suffix: '+',
    label: 'Global Ports & Hubs',
    caption: 'Seamless Maritime and Air Gateway Connectivity',
  },
  {
    target: 99.4,
    decimals: 1,
    suffix: '%',
    label: 'On-Time Performance',
    caption: 'Consistent Schedule Reliability Across Routes',
  },
  {
    target: 450,
    suffix: '+',
    label: 'Active Trade Lanes',
    caption: 'Connecting Key International Commerce Corridors',
  },
  {
    target: 24,
    suffix: '/7',
    label: 'Dedicated Support',
    caption: 'Round-the-Clock Operations Command Desk',
  },
];

interface AnimatedNumberProps {
  target: number;
  decimals?: number;
  suffix: string;
  inView: boolean;
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  target,
  decimals = 0,
  suffix,
  inView,
}) => {
  const [displayValue, setDisplayValue] = useState<string>(
    decimals > 0 ? (0).toFixed(decimals) : '0'
  );

  useEffect(() => {
    if (!inView) return;

    let animationFrameId = 0;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      if (decimals > 0) {
        setDisplayValue(current.toFixed(decimals));
      } else {
        setDisplayValue(Math.round(current).toString());
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(decimals > 0 ? target.toFixed(decimals) : target.toString());
      }
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [inView, target, decimals]);

  return (
    <span className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
};

interface StatsStripProps {
  embedded?: boolean;
}

export const StatsStrip: React.FC<StatsStripProps> = ({ embedded = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });

  const gridContent = (
    <div ref={containerRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {STATS_ITEMS.map((stat, idx) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
          className="group relative rounded-2xl bg-gradient-to-br from-[#0A1B42]/90 via-[#0E275E]/80 to-[#143780]/75 hover:from-[#102961] hover:to-[#1D4ED8]/75 backdrop-blur-md border border-white/15 hover:border-[#38BDF8]/55 px-4 py-5 sm:px-6 sm:py-7 text-center sm:text-left transition-all duration-300 hover:-translate-y-1.5 shadow-[0_12px_30px_-10px_rgba(6,13,31,0.65)] hover:shadow-[0_20px_40px_-14px_rgba(37,99,235,0.4)] overflow-hidden"
        >
          {/* Top subtle blue highlight bar on hover */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight leading-none">
            <AnimatedNumber
              target={stat.target}
              decimals={stat.decimals}
              suffix={stat.suffix}
              inView={isInView}
            />
          </div>
          <div className="mt-2 sm:mt-2.5 text-xs sm:text-sm font-bold text-[#38BDF8] tracking-wide uppercase">
            {stat.label}
          </div>
          <p className="mt-1 text-[11px] sm:text-xs text-slate-300 group-hover:text-white leading-relaxed hidden sm:block transition-colors">
            {stat.caption}
          </p>
        </motion.div>
      ))}
    </div>
  );

  if (embedded) {
    return (
      <div aria-label="Key Operational Statistics" className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-white/15">
        {gridContent}
      </div>
    );
  }

  return (
    <section
      aria-label="Key Operational Statistics"
      className="relative py-12 sm:py-16 bg-frytbox-gradient text-white overflow-hidden border-y border-white/15"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.14),transparent_55%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {gridContent}
      </div>
    </section>
  );
};
