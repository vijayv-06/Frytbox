import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/companyData';

const MOBILE_HERO_IMAGES = [
  {
    src: SERVICES_DATA[1].image, // Ocean Freight
    alt: 'FRYTBOX Ocean Freight Container Vessel',
    objectPosition: '46% center',
  },
  {
    src: SERVICES_DATA[0].image, // Air Freight
    alt: 'FRYTBOX Air Freight Cargo Aircraft',
    objectPosition: '42% center',
  },
  {
    src: SERVICES_DATA[2].image, // Road Logistics
    alt: 'FRYTBOX Inland Road Logistics Fleet',
    objectPosition: '62% center',
  },
  {
    src: SERVICES_DATA[5].image, // Warehousing
    alt: 'FRYTBOX Logistics Hub & Warehousing',
    objectPosition: '50% center',
  },
  {
    src: SERVICES_DATA[3].image, // Project Logistics
    alt: 'FRYTBOX Project Cargo & Heavy Lift',
    objectPosition: '48% center',
  },
  {
    src: SERVICES_DATA[4].image, // Customs Clearance
    alt: 'FRYTBOX Customs Clearance & Brokerage',
    objectPosition: '42% center',
  },
];

export const HeroVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile((prev) => (prev !== mobile ? mobile : prev));
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  // Rotate responsive mobile service background images smoothly
  useEffect(() => {
    if (!isMobile) return;
    const interval = window.setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % MOBILE_HERO_IMAGES.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [isMobile]);

  const videoSrc = `${import.meta.env.BASE_URL}videos/Frytbox11.mp4`;

  useEffect(() => {
    if (isMobile) return;
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = 1.0;
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;

    const playVideo = () => {
      if (!video) return;
      video.muted = true;
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {
          const resumeOnTouch = () => {
            video.play().catch(() => {});
            window.removeEventListener('touchstart', resumeOnTouch);
            window.removeEventListener('click', resumeOnTouch);
          };
          window.addEventListener('touchstart', resumeOnTouch, { once: true });
          window.addEventListener('click', resumeOnTouch, { once: true });
        });
      }
    };

    playVideo();

    const handleEnded = () => {
      video.currentTime = 0;
      playVideo();
    };

    const handlePause = () => {
      if (document.visibilityState === 'visible') {
        playVideo();
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        playVideo();
      }
    };

    video.addEventListener('ended', handleEnded);
    video.addEventListener('pause', handlePause);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('pause', handlePause);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isMobile, videoSrc]);

  return (
    <section className="relative min-h-[85vh] sm:min-h-[88vh] lg:min-h-[94vh] flex items-end overflow-hidden bg-frytbox-gradient">
      {/* Background Layer: Service Images on Mobile (<768px) / Clear Looping Video on Desktop (>=768px) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        {isMobile ? (
          <div className="md:hidden absolute inset-0 w-full h-full">
            {MOBILE_HERO_IMAGES.map((img, idx) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                style={{ objectPosition: img.objectPosition }}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                  idx === activeImageIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              />
            ))}
            {/* Subtle bottom vignette for crisp mobile readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#060D1F]/85 via-[#0B1D45]/30 to-black/15" />
          </div>
        ) : (
          <div className="hidden md:block absolute inset-0 w-full h-full">
            {/* Pure clear looping video — no color tints or opacity overlays */}
            <video
              key="desktop-frytbox11"
              ref={videoRef}
              src={videoSrc}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          </div>
        )}
      </div>

      {/* Bottom-Aligned Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-10 sm:pb-14 lg:pb-16 flex flex-col justify-end">
        <div className="max-w-3xl">
          {/* Subtle Tagline */}
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#060D1F]/75 to-[#17408B]/75 backdrop-blur-md px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full mb-3.5 sm:mb-4 border border-white/25 text-[10px] sm:text-xs font-semibold tracking-wider text-white uppercase max-w-full shadow-lg">
            <span className="truncate">GLOBAL FREIGHT FORWARDING & SUPPLY CHAIN</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.12] sm:leading-[1.08] font-display drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
            Powering Supply Chains. <br />
            <span className="text-white">Connecting the </span>
            <span className="text-[#38BDF8]">Future.</span>
          </h1>

          {/* Concise Subtitle */}
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-white/95 font-normal leading-relaxed max-w-2xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            Reliable Multimodal Air, Ocean, and Inland Freight Solutions designed to streamline your global trade from Factory Floor to Customer Door.
          </p>

          {/* Primary CTA */}
          <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center space-y-2.5 sm:space-y-0 sm:space-x-4">
            <Link
              to="/services"
              className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#3B82F6] hover:to-[#2563EB] border border-white/25 transition-all shadow-xl hover:shadow-blue-500/35 flex items-center justify-center space-x-2 text-center active:scale-[0.98]"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
