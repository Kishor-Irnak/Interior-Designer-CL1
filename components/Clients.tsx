"use client";

import React from "react";

const clients = [
  {
    id: "01",
    name: "VERITAS STUDIO",
    category: "Architecture",
    logo: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polygon points="20 4 36 34 4 34" />
        <line x1="20" y1="14" x2="20" y2="34" />
      </svg>
    ),
  },
  {
    id: "02",
    name: "LUMINA DESIGN",
    category: "Lighting & Spatial",
    logo: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="20" cy="20" r="14" />
        <circle cx="20" cy="20" r="6" />
      </svg>
    ),
  },
  {
    id: "03",
    name: "KANSO SPACES",
    category: "Minimalist Interiors",
    logo: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="8" y="8" width="24" height="24" rx="2" />
        <line x1="8" y1="20" x2="32" y2="20" />
      </svg>
    ),
  },
  {
    id: "04",
    name: "FORMA HABITAT",
    category: "Luxury Furniture",
    logo: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M10 30L20 10L30 30Z" />
        <circle cx="20" cy="24" r="3" />
      </svg>
    ),
  },
  {
    id: "05",
    name: "AURA CRAFT",
    category: "Custom Cabinetry",
    logo: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="6" y="10" width="28" height="20" rx="3" />
        <path d="M14 10V30M26 10V30" />
      </svg>
    ),
  },
  {
    id: "06",
    name: "APEX STRUCTURES",
    category: "Residential Dev",
    logo: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M6 32L20 8L34 32H6Z" />
        <path d="M13 20H27" />
      </svg>
    ),
  },
  {
    id: "07",
    name: "MODUS LIVING",
    category: "Urban Estates",
    logo: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="15" cy="20" r="10" />
        <circle cx="25" cy="20" r="10" />
      </svg>
    ),
  },
  {
    id: "08",
    name: "ATELIER LUXE",
    category: "Bespoke Refits",
    logo: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polygon points="20 6 34 16 34 34 6 34 6 16" />
      </svg>
    ),
  },
];

const duplicatedClients = [...clients, ...clients, ...clients];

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
          100% { transform: translate3d(-33.333%, 0, 0); }
        }
        .animate-clients-marquee {
          animation: clients-marquee 25s linear infinite;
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
                className="group flex-shrink-0 w-[150px] sm:w-[200px] md:w-[230px] p-5 sm:p-7 rounded-2xl bg-white border border-black/8 hover:border-black/25 hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer"
              >
                <div className="text-[#111111]/70 group-hover:text-[#111111] group-hover:scale-110 transition-all duration-300 mb-2.5">
                  {client.logo}
                </div>
                <h3 className="text-[11px] sm:text-[12.5px] font-bold tracking-[0.16em] text-[#111111] uppercase truncate w-full">
                  {client.name}
                </h3>
                <span className="text-[9.5px] sm:text-[10px] text-[#8c7a6b] font-mono tracking-wider uppercase mt-1 opacity-70 group-hover:opacity-100 transition-opacity truncate w-full">
                  {client.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
