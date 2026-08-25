"use client";

import React from "react";

const works = [
  {
    id: "01",
    title: "Architectural Sanctuary",
    image: "/hero1.jpg",
  },
  {
    id: "02",
    title: "Interior Elegance",
    image: "/hero2.jpg",
  },
  {
    id: "03",
    title: "Spatial Harmony",
    image: "/hero3.jpg",
  },
  {
    id: "04",
    title: "Bespoke Kitchen Suite",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "05",
    title: "Modern Penthouse Villa",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "06",
    title: "Zen Living Lounge",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
];

export default function OurWork() {
  return (
    <section
      id="projects"
      className="w-full bg-[#fcfbf9] text-[#111111] font-sans py-20 lg:py-28 px-6 md:px-12 border-t border-black/5"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* --- Header --- */}
        <div className="flex flex-col items-start mb-12 lg:mb-16">
          <span className="text-[#8c7a6b] text-[11px] font-mono tracking-[0.25em] uppercase mb-2 font-semibold">
            [ LATEST WORK ]
          </span>
          <h2 className="text-[#111111] text-[32px] sm:text-[44px] lg:text-[52px] font-medium tracking-tight">
            Some of our projects
          </h2>
        </div>

        {/* --- Work Grid (Light Theme - Images & Titles Only) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {works.map((work) => (
            <div
              key={work.id}
              className="group relative h-[340px] sm:h-[400px] rounded-2xl overflow-hidden bg-white border border-black/10 transition-all duration-500 hover:border-black/25 hover:shadow-2xl"
            >
              {/* Image */}
              <img
                src={work.image}
                alt={work.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Gradient Overlay for card title legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-300 group-hover:from-black/95" />

              {/* Title & Index Badge */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-1 z-10">
                <span className="text-[#e2d6c3] text-[11px] font-mono tracking-widest font-medium">
                  {work.id}
                </span>
                <h3 className="text-white text-[20px] sm:text-[22px] font-medium tracking-wide group-hover:text-[#e2d6c3] transition-colors">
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
