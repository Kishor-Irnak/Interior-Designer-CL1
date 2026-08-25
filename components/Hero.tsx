"use client";

import React, { useState, useEffect, useCallback } from "react";

const heroImages = [
  {
    id: "01",
    src: "/hero1.jpg",
    alt: "Modern architectural sanctuary with refined materials",
    caption: "Architectural Sanctuary",
  },
  {
    id: "02",
    src: "/hero2.jpg",
    alt: "Luxury interior living space illuminated by warm light",
    caption: "Interior Elegance",
  },
  {
    id: "03",
    src: "/hero3.jpg",
    alt: "Minimalist spatial composition with natural textures",
    caption: "Spatial Harmony",
  },
];

const navLinks = [
  {
    id: "01",
    label: "Projects",
    href: "#projects",
    desc: "Showcase of our finest delivered craftsmanship",
  },
  {
    id: "02",
    label: "Our Clients",
    href: "#clients",
    desc: "Trusted by industry leaders & partners",
  },
  {
    id: "03",
    label: "About Us",
    href: "#about",
    desc: "Our story, vision & architectural philosophy",
  },
  {
    id: "04",
    label: "Services",
    href: "#services",
    desc: "Bespoke kitchen, bathroom & interior solutions",
  },
  {
    id: "05",
    label: "Testimonials",
    href: "#testimonials",
    desc: "What our clients say about Dhamu",
  },
  {
    id: "06",
    label: "Contact Us",
    href: "#contact",
    desc: "Get in touch for bespoke project consultations",
  },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      setPrevIndex(prev);
      return (prev + 1) % heroImages.length;
    });
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      setPrevIndex(prev);
      return prev === 0 ? heroImages.length - 1 : prev - 1;
    });
  }, []);

  const goToSlide = (index: number) => {
    if (index === currentIndex) return;
    setPrevIndex(currentIndex);
    setCurrentIndex(index);
  };

  // Close menu on ESC key and prevent body scroll when menu is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Auto-scrolling in continuous infinite loop every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3500);

    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section
      className="relative w-full h-[100dvh] min-h-[600px] overflow-hidden font-sans bg-[#121212] select-none"
    >
      {/* Background Image Carousel with Seamless Crossfade */}
      <div className="absolute inset-0 w-full h-full">
        {heroImages.map((image, index) => {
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
              key={image.id}
              className={`absolute inset-0 w-full h-full ${layerClass}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="eager"
                className="w-full h-full object-cover object-center"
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
      <div className="relative z-20 w-full h-full flex flex-col justify-between px-6 md:px-12 py-8 md:py-10">
        {/* --- Top Header Navigation --- */}
        <header className="flex items-center justify-between w-full">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src="/Dhamu PS - logo.png"
              alt="Dhamu Project Solution Logo"
              className="h-10 md:h-12 w-auto object-contain shrink-0"
            />
            <div className="hidden md:flex flex-col">
              <div className="text-[#e2d6c3] text-[12px] md:text-[14px] font-bold tracking-[0.2em] uppercase">
                Dhamu
              </div>
              <span className="text-[#e2d6c3]/70 text-[9px] md:text-[10px] tracking-widest uppercase font-medium -mt-0.5">
                Project Solution
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-5 text-[#e2d6c3] text-[11px] md:text-[12px] font-medium tracking-widest uppercase">
            <button
              onClick={() => handleNavClick("#about")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              about us
            </button>
            <span className="opacity-40">,</span>
            <button
              onClick={() => handleNavClick("#services")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              services
            </button>
            <span className="opacity-40">,</span>
            <button
              onClick={() => handleNavClick("#projects")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              projects
            </button>
            <span className="opacity-40">,</span>
            <button
              onClick={() => handleNavClick("#testimonials")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              testimonials
            </button>
            <span className="opacity-40">,</span>
            <button
              onClick={() => handleNavClick("#contact")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              contact
            </button>
          </nav>

          {/* Menu Button */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#e2d6c3]/30 bg-black/20 backdrop-blur-md text-[#e2d6c3] text-[11px] md:text-[12px] font-medium tracking-widest uppercase hover:bg-[#e2d6c3] hover:text-[#111111] transition-all transform hover:scale-105 active:scale-95 group shadow-md"
            aria-label="Open navigation menu"
          >
            <svg
              width="14"
              height="8"
              viewBox="0 0 14 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              className="group-hover:stroke-current"
            >
              <path d="M0 1H14M0 7H14" />
            </svg>
            MENU
          </button>
        </header>

        {/* --- Center Content Area --- */}
        <div className="w-full flex-1 flex flex-col justify-center pt-10">
          {/* Headline */}
          <h1 className="text-white text-[42px] leading-[1.05] sm:text-[56px] lg:text-[72px] lg:leading-[1.1] font-medium tracking-[-0.02em] max-w-[850px] mb-6 lg:mb-10">
            Harmony shaped by light,
            <br className="hidden sm:block" /> material, and space.
          </h1>

          {/* Subheadline and CTA Button Container */}
          <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-0">
            <p className="text-white/90 text-[15px] sm:text-[16px] leading-[1.6] max-w-[500px] font-normal backdrop-blur-[2px] bg-black/10 p-2 rounded-lg lg:bg-transparent lg:p-0">
              We craft spaces where light, texture, and proportion form a quiet
              dialogue between architecture and emotion — timeless, balanced,
              and deeply human.
            </p>

            <button className="inline-flex w-fit items-center justify-center gap-3 px-7 py-3.5 bg-white rounded-full text-[#111111] text-[11px] font-bold uppercase tracking-[0.08em] hover:bg-gray-100 transition-all transform hover:scale-105 active:scale-95 group shadow-lg">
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
            <span className="text-white/70 text-[10px] tracking-[0.2em] font-medium uppercase">
              [Scroll Down]
            </span>
            <span className="hidden sm:inline-block text-white/30 text-[10px]">
              |
            </span>
            <span className="text-[#e2d6c3]/80 text-[11px] tracking-wider font-light">
              {heroImages[currentIndex].caption}
            </span>
          </div>

          {/* Interactive Slide Controls & Progress Indicators */}
          <div className="flex items-center gap-6">
            {/* Slide Numbers & Progress Bar */}
            <div className="flex items-center gap-3">
              {heroImages.map((img, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={img.id}
                    onClick={() => goToSlide(index)}
                    className="flex flex-col items-center gap-1 group py-2"
                    aria-label={`Go to slide ${index + 1}`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-mono transition-colors ${
                          isActive
                            ? "text-white font-semibold"
                            : "text-white/40 group-hover:text-white/70"
                        }`}
                      >
                        {img.id}
                      </span>
                    </div>

                    {/* Progress Bar Line */}
                    <div className="w-10 md:w-12 h-[2px] bg-white/20 rounded-full overflow-hidden relative">
                      <div
                        className={`h-full bg-[#e2d6c3] transition-all ${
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
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white/60 hover:bg-white/10 transition-all active:scale-95"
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
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white/60 hover:bg-white/10 transition-all active:scale-95"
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

      {/* --- Right Side Slide-Over Drawer Navigation (Desktop & Mobile) --- */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/75 backdrop-blur-sm z-[99] transition-opacity duration-500 ease-in-out ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Slide Drawer Panel */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[480px] md:w-[520px] bg-[#121212] border-l border-white/10 text-white z-[100] transform transition-transform duration-500 ease-out flex flex-col justify-between p-8 sm:p-12 select-none shadow-2xl overflow-y-auto ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <img
              src="/Dhamu PS - logo.png"
              alt="Dhamu Project Solution Logo"
              className="h-9 w-auto object-contain shrink-0"
            />
            <div className="flex flex-col">
              <span className="text-[#e2d6c3] text-[14px] font-bold tracking-[0.2em] uppercase">
                Dhamu
              </span>
              <span className="text-[#e2d6c3]/60 text-[9px] tracking-widest uppercase font-medium">
                Project Solution
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 text-white/80 text-[11px] font-mono tracking-wider uppercase hover:bg-white hover:text-black transition-all"
            aria-label="Close navigation menu"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M1 1L11 11M1 11L11 1" />
            </svg>
            CLOSE
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <div className="py-8 flex flex-col gap-6">
          <span className="text-[#e2d6c3]/50 text-[10px] uppercase tracking-[0.25em] font-mono">
            Navigation Menu
          </span>
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.href)}
                className="group flex flex-col items-start text-left gap-1 transition-all"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-[12px] font-mono text-[#e2d6c3]/50 group-hover:text-[#e2d6c3] transition-colors">
                    {link.id}
                  </span>
                  <span className="text-[26px] sm:text-[32px] font-light tracking-tight text-white/90 group-hover:text-[#e2d6c3] group-hover:translate-x-2 transition-all">
                    {link.label}
                  </span>
                </div>
                <span className="text-[12px] text-white/40 pl-9 font-normal group-hover:text-white/70 transition-colors">
                  {link.desc}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Drawer Footer Details */}
        <div className="border-t border-white/10 pt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-[#e2d6c3]/60 uppercase tracking-widest font-mono">
              Inquiries & Consultations
            </span>
            <a
              href="mailto:info@dhamuprojects.com"
              className="text-[13px] text-white/90 hover:text-[#e2d6c3] transition-colors font-medium"
            >
              info@dhamuprojects.com
            </a>
            <span className="text-[12px] text-white/50">
              +91 98765 43210 / +1 (800) 456-7890
            </span>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] text-white/40 font-mono">
              © Dhamu Project Solution
            </span>
            <div className="flex gap-4 text-[11px] text-[#e2d6c3]/80 uppercase tracking-wider">
              <button
                onClick={() => handleNavClick("#about")}
                className="hover:text-white transition-colors"
              >
                Instagram
              </button>
              <button
                onClick={() => handleNavClick("#projects")}
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </button>
            </div>
          </div>
        </div>
      </aside>
    </section>
  );
}
