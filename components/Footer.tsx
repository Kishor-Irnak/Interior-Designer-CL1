"use client";

import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Linkedin,
  Facebook,
  Twitter,
  Youtube,
  ArrowUp,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (href: string) => {
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full bg-[#ffffff] text-[#111111] font-sans overflow-hidden border-t border-black/5 select-none"
    >
      {/* --- Main Content Container --- */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 lg:pt-24 pb-[130px] sm:pb-[170px] lg:pb-[210px]">
        {/* --- Top Header Section (Matches OurWork / Clients / Testimonial Vibe) --- */}
        <div className="flex flex-col items-start mb-12 sm:mb-16">
          <span className="text-[#8c7a6b] text-[11px] font-mono tracking-[0.25em] uppercase mb-2 font-semibold">
            [ GET IN TOUCH ]
          </span>
          <h2 className="text-[#111111] text-[30px] sm:text-[40px] lg:text-[46px] font-normal leading-[1.15] tracking-[-0.03em]">
            Let’s build something timeless
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#52525b] font-normal tracking-[-0.01em] max-w-[540px] mt-2 leading-[1.6]">
            From turnkey corporate interior contracts to bespoke residential sanctuaries, our team delivers world-class craftsmanship across India.
          </p>
        </div>

        {/* --- 4-Column Navigation & Info Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 sm:pb-12 border-b border-black/5">
          {/* Col 1: Brand & Contact Info (4 cols) */}
          <div className="lg:col-span-4 flex flex-col">
            {/* Logo & Brand Header */}
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/Dhamu PS - logo.png"
                alt="Dhamu Project Solution Logo"
                className="h-10 sm:h-11 w-auto object-contain shrink-0"
              />
              <div className="flex flex-col">
                <span className="text-[#111111] text-[14px] sm:text-[15px] font-bold tracking-[0.2em] uppercase">
                  Dhamu
                </span>
                <span className="text-[#8c7a6b] text-[9.5px] sm:text-[10px] tracking-widest uppercase font-mono font-medium -mt-0.5">
                  Project Solution
                </span>
              </div>
            </div>

            <p className="text-[#52525b] text-[13px] sm:text-[13.5px] leading-[1.65] font-normal mb-6 max-w-[340px]">
              Delivering inspired spaces through General Contracting, Corporate Interior fit-outs, and Bespoke Design-Build executions.
            </p>

            {/* Direct Contact Details */}
            <div className="space-y-3 text-[13px] text-[#52525b] font-normal">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8c7a6b] shrink-0 mt-0.5" />
                <span>
                  Studio 402, Signature Towers, BKC, Mumbai, Maharashtra 400051
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#8c7a6b] shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="hover:text-[#111111] transition-colors"
                >
                  +91 98765 43210 / +1 (800) 456-7890
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8c7a6b] shrink-0" />
                <a
                  href="mailto:info@dhamuprojects.com"
                  className="hover:text-[#111111] transition-colors"
                >
                  info@dhamuprojects.com
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-[#8c7a6b] text-[11px] font-mono tracking-[0.25em] uppercase font-semibold mb-4">
              [ NAVIGATION ]
            </h4>
            <ul className="space-y-2.5 text-[13.5px] text-[#52525b]">
              {[
                { name: "Home", href: "#home" },
                { name: "About Us", href: "#about" },
                { name: "Our Projects", href: "#projects" },
                { name: "Our Clients", href: "#clients" },
                { name: "Testimonials", href: "#testimonials" },
                { name: "Contact Us", href: "#contact" },
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className="hover:text-[#111111] transition-colors text-left cursor-pointer flex items-center gap-1.5 group"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#8c7a6b] text-[10px]">
                      ▸
                    </span>
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services & Solutions (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-[#8c7a6b] text-[11px] font-mono tracking-[0.25em] uppercase font-semibold mb-4">
              [ EXPERTISE ]
            </h4>
            <ul className="space-y-2.5 text-[13.5px] text-[#52525b]">
              <li className="hover:text-[#111111] transition-colors cursor-default">
                Corporate Interior Fit-outs
              </li>
              <li className="hover:text-[#111111] transition-colors cursor-default">
                Modular Kitchen Design &amp; Refits
              </li>
              <li className="hover:text-[#111111] transition-colors cursor-default">
                Master Bathroom Renovation
              </li>
              <li className="hover:text-[#111111] transition-colors cursor-default">
                General Contracting &amp; Turnkey
              </li>
              <li className="hover:text-[#111111] transition-colors cursor-default">
                Architectural Spatial Planning
              </li>
              <li className="hover:text-[#111111] transition-colors cursor-default">
                Luxury Villa &amp; Penthouse Interiors
              </li>
            </ul>
          </div>

          {/* Col 4: Google Maps & Socials (3 cols) */}
          <div className="lg:col-span-3 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-[#8c7a6b] text-[11px] font-mono tracking-[0.25em] uppercase font-semibold flex items-center gap-1.5">
                [ LOCATION ]
              </h4>
              <a
                href="https://maps.google.com/?q=Bandra+Kurla+Complex+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-[#8c7a6b] hover:text-[#111111] flex items-center gap-1 font-mono tracking-wider font-semibold transition-colors"
              >
                <span>Open Map</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* Small Google Maps Iframe */}
            <div className="relative rounded-2xl overflow-hidden border border-black/8 shadow-[0_4px_16px_rgba(0,0,0,0.03)] bg-[#fcfbf9] mb-4">
              <iframe
                src="https://maps.google.com/maps?q=Bandra%20Kurla%20Complex,%20Mumbai,%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="120"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Dhamu Project Solution Office Location"
                className="w-full h-[120px] contrast-[1.05]"
              />
              <div className="p-2.5 bg-white border-t border-black/5 flex items-center justify-between text-[11px] text-[#52525b]">
                <span className="truncate font-medium">BKC, Mumbai • Studio 402</span>
                <span className="text-[#8c7a6b] shrink-0 font-mono text-[10px] font-semibold">Head Office</span>
              </div>
            </div>

            {/* Social Media Links */}
            <div>
              <span className="text-[10.5px] text-[#8c7a6b] font-mono tracking-[0.2em] uppercase block mb-2 font-semibold">
                [ CONNECT ]
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {[
                  {
                    icon: <Instagram className="w-4 h-4" />,
                    label: "Instagram",
                    href: "https://instagram.com",
                  },
                  {
                    icon: <Linkedin className="w-4 h-4" />,
                    label: "LinkedIn",
                    href: "https://linkedin.com",
                  },
                  {
                    icon: <Facebook className="w-4 h-4" />,
                    label: "Facebook",
                    href: "https://facebook.com",
                  },
                  {
                    icon: <Twitter className="w-4 h-4" />,
                    label: "Twitter",
                    href: "https://twitter.com",
                  },
                  {
                    icon: <Youtube className="w-4 h-4" />,
                    label: "YouTube",
                    href: "https://youtube.com",
                  },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-8 h-8 rounded-full bg-[#fcfbf9] hover:bg-[#111111] hover:text-white text-[#111111] border border-black/8 flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 shadow-sm"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* --- Bottom Copyright & Legal Links Bar --- */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#71717a]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
            <span>
              © {new Date().getFullYear()} Dhamu Project Solution. All rights reserved.
            </span>
            <div className="flex items-center gap-4 text-[#71717a] text-[11.5px]">
              <a href="#" className="hover:text-[#111111] transition-colors">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-[#111111] transition-colors">
                Terms of Service
              </a>
              <span>•</span>
              <a href="#" className="hover:text-[#111111] transition-colors">
                Sitemap
              </a>
            </div>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#27272a] text-white text-[11px] font-medium tracking-wide uppercase shadow-sm transition-all transform hover:scale-105 active:scale-95"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* --- Background Image (Cleanly anchored at the bottom edge beneath the text) --- */}
      <div className="absolute bottom-0 left-0 right-0 w-full pointer-events-none select-none z-0 flex justify-center leading-none">
        <img
          src="/footer background-2.png"
          alt="Footer Background Scene"
          className="w-full h-auto max-h-[260px] sm:max-h-[340px] lg:max-h-[400px] object-cover object-bottom opacity-100"
        />
      </div>
    </footer>
  );
}
