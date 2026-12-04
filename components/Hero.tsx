"use client";

import React, { useState, useEffect, useCallback } from "react";
import { smoothScrollTo } from "@/lib/lenis";

const heroVideos = [
  {
    id: "01",
    src: "https://res.cloudinary.com/jryvzsx4/video/upload/v1796375743/006_Assets_11501_PM_5.mp4",
    image: "/hero1.jpg",
    alt: "Modern architectural sanctuary with refined materials",
    caption: "Architectural Sanctuary",
  },
  {
    id: "02",
    src: "https://res.cloudinary.com/jryvzsx4/video/upload/v1796375738/003_Assets_11501_PM_2.mp4",
    image: "/hero2.jpg",
    alt: "Luxury interior living space illuminated by warm light",
    caption: "Interior Elegance",
  },
  {
    id: "03",
    src: "https://res.cloudinary.com/jryvzsx4/video/upload/v1796375737/004_Assets_11501_PM_3.mp4",
    image: "/hero3.jpg",
    alt: "Minimalist spatial composition with natural textures",
    caption: "Spatial Harmony",
  },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      setPrevIndex(prev);
      return (prev + 1) % heroVideos.length;
    });
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      setPrevIndex(prev);
      return prev === 0 ? heroVideos.length - 1 : prev - 1;
    });
  }, []);

  const goToSlide = (index: number) => {
    if (index === currentIndex) return;
    setPrevIndex(currentIndex);
    setCurrentIndex(index);
  };

  const scrollToProjects = () => {
    smoothScrollTo("#projects");
  };

  // Auto-scrolling carousel every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3500);

    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section
      id="home"
      className="relative w-full h-[100dvh] min-h-[600px] overflow-hidden font-sans bg-[#121212] select-none"
    >
      {/* Background Video Carousel with Seamless Crossfade */}
      <div className="absolute inset-0 w-full h-full">
        {heroVideos.map((video, index) => {
          const isActive = index === currentIndex;
          const isPrev = index === prevIndex;

          let layerClass = "z-0 opacity-0 pointer-events-none";
          if (isActive) {
            layerClass =
              "z-[2] opacity-100 pointer-events-auto transition-opacity duration-500 ease-in-out";
          } else if (isPrev) {
            layerClass = "z-[1] opacity-100 pointer-events-none";
          }

          return (
            <div
              key={video.id}
              className={`absolute inset-0 w-full h-full ${layerClass}`}
            >
              <video
                src={video.src}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label={video.alt}
                className="w-full h-full object-cover object-center pointer-events-none lg:hidden"
              />
              <img
                src={video.image}
                alt={video.alt}
                loading="eager"
                className="hidden lg:block w-full h-full object-cover object-center pointer-events-none"
              />
            </div>
          );
        })}
      </div>

      {/* High contrast dark gradient overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/60 pointer-events-none z-10" />

      {/* Subtle Vertical Architectural Grid Lines Overlay */}
      <div className="absolute inset-0 w-full h-full grid grid-cols-4 pointer-events-none z-10">
        <div className="border-r border-white/[0.08] h-full" />
        <div className="border-r border-white/[0.08] h-full" />
        <div className="border-r border-white/[0.08] h-full" />
        <div className="h-full" />
      </div>

      {/* Main Content Wrapper */}
      <div className="relative z-20 w-full h-full flex flex-col justify-between px-6 md:px-12 pt-24 sm:pt-28 md:pt-32 pb-8 md:pb-10 max-w-[1600px] mx-auto">
        {/* Top spacer to balance flex distribution below fixed navbar */}
        <div className="hidden sm:block h-2 w-full" aria-hidden="true" />

        {/* --- Center Content Area --- */}
        <div className="w-full flex-1 flex flex-col justify-center">
          {/* Headline */}
          <h1 className="text-white text-[38px] leading-[1.08] sm:text-[56px] lg:text-[72px] lg:leading-[1.1] font-medium tracking-[-0.02em] max-w-[850px] mb-6 lg:mb-10">
            Harmony shaped by light,
            <br className="hidden sm:block" /> material, and space.
          </h1>

          {/* Subheadline and CTA Button Container */}
          <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-0">
            <p className="text-white/90 text-[14px] sm:text-[16px] leading-[1.6] max-w-[500px] font-normal backdrop-blur-[2px] bg-black/10 p-2 rounded-lg lg:bg-transparent lg:p-0">
              We craft spaces where light, texture, and proportion form a quiet
              dialogue between architecture and emotion — timeless, balanced,
              and deeply human.
            </p>

            <button
              onClick={scrollToProjects}
              className="inline-flex w-fit items-center justify-center gap-3 px-7 py-3.5 bg-white rounded-full text-[#111111] text-[11px] font-bold uppercase tracking-[0.08em] hover:bg-gray-100 transition-all transform hover:scale-105 active:scale-95 group shadow-lg cursor-pointer"
            >
              Explore our projects
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transform transition-transform group-hover:translate-x-1"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>

        {/* --- Bottom Footer Controls & Infinite Loop Navigation Indicator --- */}
        <div className="w-full pb-2 md:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-white/80 text-[10px] tracking-[0.2em] font-medium uppercase">
              [Scroll Down]
            </span>
            <span className="hidden sm:inline-block text-white/40 text-[10px]">
              |
            </span>
            <span className="text-white text-[11px] tracking-wider font-medium">
              {heroVideos[currentIndex].caption}
            </span>
          </div>

          {/* Interactive Slide Controls & Progress Indicators */}
          <div className="flex items-center gap-6">
            {/* Slide Numbers & Progress Bar */}
            <div className="flex items-center gap-3">
              {heroVideos.map((vid, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={vid.id}
                    onClick={() => goToSlide(index)}
                    className="flex flex-col items-center gap-1 group py-2 cursor-pointer"
                    aria-label={`Go to slide ${index + 1}`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-mono transition-colors ${
                          isActive
                            ? "text-white font-semibold"
                            : "text-white/50 group-hover:text-white"
                        }`}
                      >
                        {vid.id}
                      </span>
                    </div>

                    {/* Progress Bar Line */}
                    <div className="w-10 md:w-12 h-[2px] bg-white/30 rounded-full overflow-hidden relative">
                      <div
                        className={`h-full bg-white transition-all ${
                          isActive
                            ? "w-full duration-[3500ms] ease-linear"
                            : "w-0 duration-0"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Manual Prev / Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-white hover:bg-white/10 transition-all active:scale-95 cursor-pointer"
                aria-label="Previous slide"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-white hover:bg-white/10 transition-all active:scale-95 cursor-pointer"
                aria-label="Next slide"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
