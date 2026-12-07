"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

// --- Testimonial Data ---
const testimonials = [
  {
    id: 1,
    text: "We got our modular kitchen and dining storage done by Radheshyam ji's team. They listened to every small requirement we had, suggested practical hardware, and finished the whole setup without any last-minute surprises.",
    author: "Priya Sharma",
    role: "Homeowner",
    location: "Baner, Pune",
    avatar: "/avatars/priya.jpg",
    project: "Modular Kitchen & Dining",
  },
  {
    id: 2,
    text: "Finding a team that actually sticks to the promised handover date is rare. They handled our sliding wardrobes, TV unit, and false ceiling work cleanly, and the laminate finish still looks brand new.",
    author: "Rohan Verma",
    role: "Apartment Owner",
    location: "Pashan, Pune",
    avatar: "/avatars/rohan.jpg",
    project: "Wardrobes & False Ceiling",
  },
  {
    id: 3,
    text: "Our living room and master bedroom needed a complete rethink. Dhamu Project Solutions took care of the carpentry, lighting, and custom furniture end-to-end — it made the whole renovation stress-free for our family.",
    author: "Ananya Iyer",
    role: "Homeowner",
    location: "Wakad, Pune",
    avatar: "/avatars/ananya.jpg",
    project: "Living & Bedroom Interiors",
  },
  {
    id: 4,
    text: "We hired them for our retail showroom fit-out and display counters. Their carpenters understood the lighting and display proportions really well, and the space was ready right in time for our opening.",
    author: "Aarav Mehta",
    role: "Showroom Owner",
    location: "Kothrud, Pune",
    avatar: "/avatars/aarav.jpg",
    project: "Retail Showroom Fit-Out",
  },
  {
    id: 5,
    text: "What stood out most was their transparency on material rates and daily site updates. From glass-finish wardrobes to wooden partitions in our home office, the detailing is solid.",
    author: "Vikram Patel",
    role: "Penthouse Owner",
    location: "Balewadi, Pune",
    avatar: "/avatars/vikram.jpg",
    project: "Custom Furniture & Study",
  },
  {
    id: 6,
    text: "They executed our entire 3BHK turnkey interior within budget. Every corner — from the kitchen pantry to the kids' study — feels thoughtfully planned and built to last.",
    author: "Sneha Reddy",
    role: "Residential Client",
    location: "Mahalunge, Pune",
    avatar: "/avatars/sneha.jpg",
    project: "3BHK Turnkey Execution",
  },
];

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const handleNext = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 350);
  }, [isAnimating]);

  const handlePrev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1,
    );
    setTimeout(() => setIsAnimating(false), 350);
  }, [isAnimating]);

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 350);
  };

  // Auto rotation timer (5 seconds interval)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4500);

    return () => clearInterval(timer);
  }, [handleNext, isPaused]);

  // Mobile Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  const current = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      className="w-full bg-[#ffffff] text-[#111111] font-sans py-16 sm:py-20 lg:py-24 overflow-hidden relative border-t border-black/5"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14 framer-reveal">
          <div className="inline-flex items-center justify-center px-3.5 py-1 rounded-full bg-[#27272a] text-white text-[11px] font-medium tracking-wide mb-3 sm:mb-4">
            Testimonials
          </div>
          <h2 className="text-[30px] sm:text-[40px] lg:text-[46px] font-normal leading-[1.15] tracking-[-0.03em] text-[#111111] mb-3">
            Hear from our clients
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#52525b] font-normal tracking-[-0.01em] max-w-[480px] leading-[1.6]">
            Hear from our happy clients about their experience working with us
            and the quality of our craftsmanship.
          </p>
        </div>

        {/* Single Card Showcase Container */}
        <div
          className="max-w-[720px] mx-auto relative px-2 sm:px-6 framer-reveal framer-reveal-stagger-1"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Single Card */}
          <div className="relative bg-[#fcfbf9] border border-black/8 rounded-[20px] sm:rounded-[28px] p-6 sm:p-10 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] min-h-[300px] sm:min-h-[320px] flex flex-col justify-between overflow-hidden">
            {/* Top Stars & Quote Icon */}
            <div className="flex items-center justify-between mb-5 sm:mb-7">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 sm:w-5 sm:h-5 fill-[#8c7a6b] text-[#8c7a6b]"
                  />
                ))}
              </div>
              <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-[#8c7a6b]/20 rotate-180" />
            </div>

            {/* Testimonial Text */}
            <div
              className={`transition-all duration-300 transform ${
                isAnimating
                  ? "opacity-0 translate-y-2 scale-[0.98]"
                  : "opacity-100 translate-y-0 scale-100"
              }`}
            >
              <p className="text-[15px] sm:text-[19px] lg:text-[21px] leading-[1.6] text-[#27272a] font-normal tracking-[-0.01em]">
                "{current.text}"
              </p>
            </div>

            {/* Author Information */}
            <div
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-black/6 transition-all duration-300 ${
                isAnimating ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={current.avatar}
                  alt={current.author}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-black/10 flex-shrink-0"
                />
                <div>
                  <h3 className="text-[14px] sm:text-[16px] font-medium text-[#111111] tracking-[-0.01em]">
                    {current.author}
                  </h3>
                  <p className="text-[12px] sm:text-[13px] text-[#71717a]">
                    {current.role} • {current.location}
                  </p>
                </div>
              </div>

              <span className="self-start sm:self-auto text-[10.5px] sm:text-[11.5px] font-mono tracking-wider uppercase text-[#8c7a6b] bg-[#8c7a6b]/10 px-3 py-1 rounded-full font-medium">
                {current.project}
              </span>
            </div>
          </div>

          {/* Prev/Next Navigation Buttons */}
          <button
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="absolute left-[-6px] sm:left-[-18px] md:left-[-24px] top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white border border-black/10 shadow-md flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-all duration-200 z-20 focus:outline-none"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNext}
            aria-label="Next testimonial"
            className="absolute right-[-6px] sm:right-[-18px] md:right-[-24px] top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white border border-black/10 shadow-md flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-all duration-200 z-20 focus:outline-none"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex flex-col items-center gap-2 mt-6">
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`transition-all duration-300 rounded-full h-2 ${
                    idx === currentIndex
                      ? "w-7 bg-[#111111]"
                      : "w-2 bg-black/20 hover:bg-black/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
