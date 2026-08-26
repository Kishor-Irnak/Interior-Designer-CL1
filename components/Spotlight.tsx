"use client";

import React from "react";

export default function Spotlight() {
  const highlights = [
    { label: "Team of over 450+ Members" },
    { label: "Worker Strength (avg) 2500+" },
    { label: "Repeat Customers 80%" },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white select-none pt-12 sm:pt-16 lg:pt-20 border-t border-black/5">
      {/* Content Container */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 w-full mb-0 sm:mb-2 framer-reveal">
        <div className="max-w-[680px]">
          {/* Spotlight Badge */}
          <span className="text-[#8c7a6b] text-[12px] sm:text-[13px] font-mono font-semibold tracking-widest mb-3 block uppercase">
            [ SPOTLIGHT ]
          </span>

          {/* Main Title */}
          <h2 className="text-[#111111] text-[32px] sm:text-[42px] lg:text-[48px] font-normal tracking-[-0.025em] leading-[1.14] mb-4">
            We have a Pan-India footprint
          </h2>

          {/* Paragraph Description */}
          <p className="text-[#4b5563] text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] font-normal mb-6 max-w-[620px]">
            We do execute selective Projects at Pan India level, we remain
            focused on two of our strongest markets – North &amp; South India.
          </p>

          {/* Highlights Row with Vertical Divider Lines */}
          <div className="flex flex-wrap items-center gap-y-3 gap-x-6 sm:gap-x-8">
            {highlights.map((item, index) => (
              <div key={index} className="flex items-center gap-2.5">
                <span className="text-[#8c7a6b] text-[18px] sm:text-[20px] font-light leading-none">
                  |
                </span>
                <span className="text-[#111111] text-[13.5px] sm:text-[14.5px] lg:text-[15px] font-semibold tracking-tight">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 100% Full-Width Panoramic Skyline Image at the bottom of the section */}
      <div className="relative z-0 w-full pointer-events-none select-none flex justify-center leading-none overflow-hidden -mt-4 sm:-mt-10 lg:-mt-16">
        <img
          src="/spotlight bg.png"
          alt="Pan India Office Footprint"
          className="w-full h-auto object-cover object-bottom opacity-100"
        />
      </div>
    </section>
  );
}

