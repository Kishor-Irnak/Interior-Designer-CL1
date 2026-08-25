"use client";

import React from "react";

export default function Spotlight() {
  const highlights = [
    { label: "Team of over 450+ Members" },
    { label: "Worker Strength (avg) 2500+" },
    { label: "Repeat Customers 80%" },
  ];

  return (
    <section className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden bg-white select-none">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/bg.jpg"
          alt="Pan India Office Footprint"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Fading Overlays for seamless blending while keeping image vivid */}
      {/* Top white blend overlay */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white via-white/40 to-transparent z-10 pointer-events-none" />

      {/* Bottom white blend overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white via-white/30 to-transparent z-10 pointer-events-none" />

      {/* Horizontal gradient mask: soft white on left for text legibility, crystal clear image on right */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/45 to-transparent z-10 pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-20 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 w-full py-20 lg:py-28">
        <div className="max-w-[680px]">
          {/* Spotlight Badge */}
          <span className="text-[#b47836] text-[13px] sm:text-[14px] font-medium tracking-wide mb-3 block">
            Spotlight
          </span>

          {/* Main Title */}
          <h2 className="text-[#1f2937] text-[34px] sm:text-[44px] lg:text-[48px] font-normal tracking-[-0.025em] leading-[1.14] mb-5">
            We have a Pan-India footprint
          </h2>

          {/* Paragraph Description */}
          <p className="text-[#4b5563] text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] font-normal mb-10 max-w-[620px]">
            We do execute selective Projects at Pan India level, we remain
            focused on two of our strongest markets – North &amp; South India.
          </p>

          {/* Highlights Row with Vertical Divider Lines */}
          <div className="flex flex-wrap items-center gap-y-4 gap-x-6 sm:gap-x-8">
            {highlights.map((item, index) => (
              <div key={index} className="flex items-center gap-2.5">
                <span className="text-[#374151] text-[18px] sm:text-[20px] font-light leading-none">
                  |
                </span>
                <span className="text-[#1f2937] text-[13.5px] sm:text-[14.5px] lg:text-[15px] font-semibold tracking-tight">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
