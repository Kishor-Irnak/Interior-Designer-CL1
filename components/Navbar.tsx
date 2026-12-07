"use client";

import React, { useState, useEffect } from "react";
import { smoothScrollTo } from "@/lib/lenis";

const navLinks = [
  { id: "home", label: "Home", number: "01", desc: "Back to top overview" },
  {
    id: "projects",
    label: "Projects",
    number: "02",
    desc: "Showcase of our finest delivered craftsmanship",
  },
  {
    id: "clients",
    label: "Our Clients",
    number: "03",
    desc: "Trusted by industry leaders & partners",
  },
  {
    id: "about",
    label: "About Us",
    number: "04",
    desc: "Our story, vision & architectural philosophy",
  },
  {
    id: "testimonials",
    label: "Testimonials",
    number: "05",
    desc: "What our clients say about Dhamu",
  },
  {
    id: "contact",
    label: "Contact",
    number: "06",
    desc: "Get in touch for bespoke project consultations",
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Scroll listener for sticky blur navbar state and active section tracking
  useEffect(() => {
    const handleScroll = () => {
      // Toggle background blur navbar after scrolling past 30px
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section based on scroll position
      const sectionIds = [
        "home",
        "projects",
        "clients",
        "about",
        "testimonials",
        "contact",
      ];
      const scrollPosition = window.scrollY + 200;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll and handle Escape key when Drawer menu is open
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

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    smoothScrollTo(`#${id}`);
  };

  return (
    <>
      {/* ========================================================
          FIXED STICKY NAVBAR WITH BACKDROP BLUR ON SCROLL
         ======================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out select-none ${
          isScrolled
            ? "bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] py-3.5 md:py-4 px-5 sm:px-8 md:px-12"
            : "bg-transparent border-b border-transparent py-6 md:py-8 px-6 md:px-12"
        }`}
      >
        <div className="w-full max-w-[1600px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
            aria-label="Dhamu Project Solution Home"
          >
            <img
              src="/Dhamu PS - logo.png"
              alt="Dhamu Project Solution Logo"
              className={`w-auto object-contain shrink-0 transition-all duration-300 ${
                isScrolled ? "h-8 md:h-10" : "h-10 md:h-12"
              } group-hover:opacity-90`}
            />
            <div className="flex flex-col">
              <div className="text-white text-[13px] md:text-[15px] font-bold tracking-[0.2em] uppercase transition-colors group-hover:text-white/90">
                Dhamu
              </div>
              <span className="text-white/80 text-[9.5px] md:text-[10.5px] tracking-widest uppercase font-medium -mt-0.5 transition-colors group-hover:text-white">
                Project Solution
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-5 text-[12px] md:text-[13px] font-semibold tracking-widest uppercase"
            aria-label="Main Navigation"
          >
            {navLinks.map((link, idx) => {
              const isActive = activeSection === link.id;
              return (
                <React.Fragment key={link.id}>
                  {idx > 0 && (
                    <span className="text-white/30 text-[11px]">,</span>
                  )}
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className={`relative py-1 cursor-pointer transition-all duration-200 group focus:outline-none ${
                      isActive
                        ? "text-white font-bold"
                        : "text-white/70 hover:text-white font-medium"
                    }`}
                  >
                    {link.label.toLowerCase()}
                    {/* Subtle glowing active dot / line */}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-white rounded-full transition-all" />
                    )}
                  </button>
                </React.Fragment>
              );
            })}
          </nav>

          {/* Right Action: Menu Trigger Button */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setIsMenuOpen(true)}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/40 text-white text-[11px] md:text-[12px] font-bold tracking-widest uppercase transition-all transform hover:scale-105 active:scale-95 group shadow-md cursor-pointer focus:outline-none ${
                isScrolled
                  ? "bg-white/10 backdrop-blur-md hover:bg-white hover:text-[#111111]"
                  : "bg-black/30 backdrop-blur-md hover:bg-white hover:text-[#111111]"
              }`}
              aria-label="Open navigation menu"
            >
              <svg
                width="14"
                height="8"
                viewBox="0 0 14 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="group-hover:stroke-current transition-colors"
              >
                <path d="M0 1H14M0 7H14" />
              </svg>
              MENU
            </button>
          </div>
        </div>
      </header>

      {/* ========================================================
          RIGHT SIDE SLIDE-OVER DRAWER NAVIGATION (PHONE & DESKTOP)
         ======================================================== */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/75 backdrop-blur-md z-[99] transition-opacity duration-500 ease-in-out ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden={!isMenuOpen}
      />

      {/* Slide Drawer Panel */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[480px] md:w-[520px] bg-[#121212] border-l border-white/10 text-white z-[100] transform transition-transform duration-500 ease-out flex flex-col justify-between p-7 sm:p-12 select-none shadow-2xl overflow-y-auto ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu Drawer"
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
              <span className="text-white text-[14px] font-bold tracking-[0.2em] uppercase">
                Dhamu
              </span>
              <span className="text-white/80 text-[9px] tracking-widest uppercase font-medium">
                Project Solution
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/30 text-white text-[11px] font-mono font-semibold tracking-wider uppercase hover:bg-white hover:text-black transition-all cursor-pointer focus:outline-none"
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
          <span className="text-white/70 text-[10px] uppercase tracking-[0.25em] font-mono font-semibold">
            Navigation Menu
          </span>
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="group flex flex-col items-start text-left gap-1 transition-all cursor-pointer focus:outline-none"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-[12px] font-mono text-white/60 group-hover:text-white transition-colors">
                    {link.number}
                  </span>
                  <span className="text-[26px] sm:text-[32px] font-medium tracking-tight text-white group-hover:translate-x-2 transition-all">
                    {link.label}
                  </span>
                </div>
                <span className="text-[12px] text-white/60 pl-9 font-normal group-hover:text-white/90 transition-colors">
                  {link.desc}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Drawer Footer Details */}
        <div className="border-t border-white/10 pt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-white/70 uppercase tracking-widest font-mono font-medium">
              Inquiries & Consultations
            </span>
            <a
              href="mailto:info@dhamuprojects.com"
              className="text-[13px] text-white hover:underline transition-colors font-medium"
            >
              info@dhamuprojects.com
            </a>
            <span className="text-[12px] text-white/70">
              +91 98765 43210 / +1 (800) 456-7890
            </span>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] text-white/50 font-mono">
              © Dhamu Project Solution
            </span>
            <div className="flex gap-4 text-[11px] text-white font-medium uppercase tracking-wider">
              <button
                onClick={() => scrollToSection("about")}
                className="hover:text-white/70 transition-colors cursor-pointer"
              >
                Instagram
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="hover:text-white/70 transition-colors cursor-pointer"
              >
                LinkedIn
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
