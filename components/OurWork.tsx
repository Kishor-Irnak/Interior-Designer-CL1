"use client";

import React from "react";

const works = [
  {
    id: "01",
    title: "Architectural Sanctuary",
    video:
      "https://res.cloudinary.com/jryvzsx4/video/upload/v1796375733/009_Assets_11501_PM.mp4",
  },
  {
    id: "02",
    title: "Interior Elegance",
    video:
      "https://res.cloudinary.com/jryvzsx4/video/upload/v1796375731/008_Assets_11501_PM_7.mp4",
  },
  {
    id: "03",
    title: "Spatial Harmony",
    video:
      "https://res.cloudinary.com/jryvzsx4/video/upload/v1796375730/005_Assets_11501_PM_4.mp4",
  },
  {
    id: "04",
    title: "Bespoke Kitchen Suite",
    video:
      "https://res.cloudinary.com/jryvzsx4/video/upload/v1796375727/002_Assets_11501_PM_1.mp4",
  },
  {
    id: "05",
    title: "Modern Penthouse Villa",
    video:
      "https://res.cloudinary.com/jryvzsx4/video/upload/v1796375727/007_Assets_11501_PM_6.mp4",
  },
  {
    id: "06",
    title: "Zen Living Lounge",
    video:
      "https://res.cloudinary.com/jryvzsx4/video/upload/v1796375743/006_Assets_11501_PM_5.mp4",
  },
];

export default function OurWork() {
  return (
    <section
      id="projects"
      className="w-full bg-[#fcfbf9] text-[#111111] font-sans py-14 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-12 border-t border-black/5 select-none"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* --- Header --- */}
        <div className="flex flex-col items-start mb-8 sm:mb-12 lg:mb-16 framer-reveal">
          <span className="text-[#8c7a6b] text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase mb-1.5 font-semibold">
            [ LATEST WORK ]
          </span>
          <h2 className="text-[#111111] text-[26px] sm:text-[38px] lg:text-[50px] font-medium tracking-tight leading-[1.15]">
            Some of our projects
          </h2>
        </div>

        {/* --- Work Grid (Optimized for Phone & Desktop) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {works.map((work, idx) => (
            <div
              key={work.id}
              className={`framer-reveal framer-reveal-stagger-${(idx % 3) + 1} group relative h-[260px] sm:h-[340px] md:h-[380px] lg:h-[400px] rounded-xl sm:rounded-2xl overflow-hidden bg-white border border-black/10 transition-all duration-300 hover:border-black/25 hover:shadow-2xl active:scale-[0.98] cursor-pointer`}
            >
              {/* Video */}
              <video
                src={work.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={work.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
              />

              {/* High contrast gradient overlay for legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-300 group-hover:from-black/95" />

              {/* Title & Index Badge */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 flex flex-col gap-0.5 sm:gap-1 z-10">
                <span className="text-[#e2d6c3] text-[10px] sm:text-[11px] font-mono tracking-widest font-medium">
                  {work.id}
                </span>
                <h3 className="text-white text-[17px] sm:text-[20px] lg:text-[22px] font-medium tracking-wide group-hover:text-[#e2d6c3] transition-colors leading-snug">
                  {work.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
