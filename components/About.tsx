"use client";

import React, { useState, useEffect, useRef } from "react";

function CountUpNumber({
  target,
  suffix = "",
  prefix = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTimestamp: number | null = null;
          const duration = 2000; // 2 seconds animation

          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min(
              (timestamp - startTimestamp) / duration,
              1,
            );
            // Ease out cubic curve for smooth deceleration towards final number
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            const currentCount = Math.floor(easeOutProgress * target);
            setCount(currentCount);

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(target);
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [target, hasAnimated]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const [isExpanded, setIsExpanded] = useState(false);

  const stats = [
    {
      numericValue: 50,
      suffix: " MSQ.FT.",
      label: "AREA DEVELOPED",
      desc: "Commercial and corporate space delivered across strategic regions",
    },
    {
      numericValue: 500,
      suffix: " +",
      label: "DELIVERED PROJECTS",
      desc: "General Contracting, Interior Contracts & Design-Build executions",
    },
    {
      numericValue: 250,
      suffix: " +",
      label: "HAPPY CUSTOMERS",
      desc: "Deep relationships with leading corporate clients nationwide",
    },
  ];

  return (
    <section
      id="about"
      className="w-full bg-[#ffffff] text-[#111111] font-sans overflow-hidden py-20 lg:py-28 border-t border-zinc-100"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* --- TOP ROW: OVERVIEW & DELIVERING INSPIRED SPACES --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-16 lg:mb-24 framer-reveal">
          {/* Left Column: Badge & Main Title */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#18181a] text-white text-[12px] font-medium tracking-wider uppercase mb-6 shadow-sm">
              Overview
            </div>

            <h2 className="text-[40px] sm:text-[52px] lg:text-[60px] font-normal leading-[1.08] tracking-[-0.03em] text-[#111111]">
              Delivering <br className="hidden sm:inline" />
              inspired spaces
            </h2>
          </div>

          {/* Right Column: Paragraph Content & Read More */}
          <div className="lg:col-span-7 space-y-6 lg:pt-4">
            <p className="text-[16px] sm:text-[18px] leading-[1.7] text-[#3f3f46] font-normal">
              We are a leading Corporate Interior fit out firm with over 30
              years of experience. We specialize in General contracting,
              Interior contracts &amp; Design-Build engagements. We have minimum
              dependency on external resources as our in-house design and
              execution capabilities put us in a unique position to provide
              seamless experience to our clients.
            </p>

            <p className="text-[15px] sm:text-[17px] leading-[1.7] text-[#71717a] font-normal">
              We have a Pan-India footprint, serving our clients at multiple
              locations. While we execute select Projects across India, we have
              sharp focus on our core strengths — North and South India — where
              our presence is strongest and our relationships run deep.
            </p>

            {isExpanded && (
              <div className="pt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#52525b] border-t border-zinc-200/80 animate-fadeIn space-y-4">
                <p>
                  With complete end-to-end management, state-of-the-art in-house
                  capabilities, and dedicated project leaders, we ensure every
                  corporate project is delivered on schedule with international
                  quality standards.
                </p>
              </div>
            )}

            <div className="pt-2">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-zinc-900 text-white hover:bg-zinc-800 transition-all text-[13px] font-medium tracking-wide group shadow-sm hover:shadow"
              >
                <span>{isExpanded ? "Show less" : "Read more"}</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-300 ${
                    isExpanded ? "rotate-180" : "group-hover:translate-x-1"
                  }`}
                >
                  <path d="M5 12l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* --- BOTTOM ROW: STATS --- */}
        <div className="pt-12 border-t border-zinc-200/80">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`framer-reveal framer-reveal-stagger-${idx + 1} p-8 rounded-2xl bg-zinc-50 border border-zinc-200/60 hover:border-zinc-300 hover:bg-zinc-100/60 transition-all duration-300 flex flex-col justify-between group`}
              >
                <div>
                  <div className="text-[44px] sm:text-[50px] lg:text-[56px] font-light leading-none tracking-tight text-[#111111] mb-3 group-hover:text-amber-800 transition-colors">
                    <CountUpNumber
                      target={stat.numericValue}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div className="text-[13px] sm:text-[14px] font-bold tracking-wider text-[#18181a] uppercase mb-2">
                    {stat.label}
                  </div>
                </div>
                <div className="text-[13px] leading-[1.6] text-[#71717a] font-normal pt-3 border-t border-zinc-200/80">
                  {stat.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
