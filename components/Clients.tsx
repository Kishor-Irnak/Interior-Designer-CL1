"use client";

import React from "react";

const clients = [
  {
    id: "01",
    name: "ALPHA CREST",
    tagline: "Building Tomorrow",
    logo: "/logo-demo-1.png",
  },
  {
    id: "02",
    name: "APEX STRUCTURES",
    tagline: "Stronger Spaces",
    logo: "/logo-demo-2.png",
  },
  {
    id: "03",
    name: "VERDANT LIVING",
    tagline: "Design For Life",
    logo: "/logo-demo-3.png",
  },
  {
    id: "04",
    name: "ATELIER LUXE",
    tagline: "Crafting Spaces",
    logo: "/logo-demo-4.png",
  },
  {
    id: "05",
    name: "NEXORA STUDIO",
    tagline: "Ideas In Structure",
    logo: "/logo-demo-5.png",
  },
  {
    id: "06",
    name: "CROWN BUILDS",
    tagline: "Quality. Value. Trust.",
    logo: "/logo-demo-6.png",
  },
];

// Duplicate 4 times to ensure seamless infinite looping on all screen sizes (mobile to ultrawide)
const duplicatedClients = [...clients, ...clients, ...clients, ...clients];

export default function Clients() {
  return (
    <section
      id="clients"
      className="w-full bg-[#fcfbf9] text-[#111111] font-sans py-16 sm:py-20 lg:py-24 overflow-hidden relative border-t border-black/5 select-none"
    >
      {/* Pure CSS hardware-accelerated GPU infinite marquee animation */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes clients-marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-25%, 0, 0); }
        }
        .animate-clients-marquee {
          animation: clients-marquee 28s linear infinite;
          will-change: transform;
        }
        .animate-clients-marquee:hover {
          animation-play-state: paused;
        }
        @media (max-width: 640px) {
          .animate-clients-marquee {
            animation-duration: 18s;
          }
        }
      `,
        }}
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12 mb-8 sm:mb-12">
        {/* --- Section Header --- */}
        <div className="flex flex-col items-start">
          <span className="text-[#8c7a6b] text-[11px] font-mono tracking-[0.25em] uppercase mb-2 font-semibold">
            [ OUR CLIENTS ]
          </span>
          <h2 className="text-[#111111] text-[28px] sm:text-[38px] lg:text-[44px] font-medium tracking-tight">
            Trusted by Industry Leaders & Partners
          </h2>
        </div>
      </div>

      {/* --- Infinite Rotating Carousel Wrapper --- */}
      <div className="relative w-full overflow-hidden">
        {/* Side edge subtle fade gradients for smooth seamless look on mobile & desktop */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#fcfbf9] via-[#fcfbf9]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#fcfbf9] via-[#fcfbf9]/80 to-transparent z-10 pointer-events-none" />

        {/* Marquee Track */}
        <div className="flex w-full overflow-hidden py-3">
          <div className="flex gap-4 sm:gap-6 w-max animate-clients-marquee">
            {duplicatedClients.map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="group flex-shrink-0 w-[160px] sm:w-[200px] md:w-[230px] h-[120px] sm:h-[140px] md:h-[155px] p-4 sm:p-6 rounded-2xl bg-white border border-black/8 hover:border-black/25 hover:shadow-xl transition-all duration-300 flex items-center justify-center cursor-pointer shadow-sm"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} - ${client.tagline}`}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
