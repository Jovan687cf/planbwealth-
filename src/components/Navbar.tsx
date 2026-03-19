"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { EVENT, NAV_LINKS } from "@/lib/constants";

const LEFT_LINKS = NAV_LINKS.slice(0, 2);
const RIGHT_LINKS = NAV_LINKS.slice(2);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <nav
      aria-label="Main navigation"
      className={`nav-accent-border fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-950/95 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 sm:h-20">
        {/* Left nav links */}
        <div className="hidden md:flex items-center gap-6">
          {LEFT_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wider text-white/70 hover:text-gold-500 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Center — Event name */}
        <a
          href="#"
          className="flex flex-col items-center group"
          aria-label="Plan B Wealth Summit — Home"
        >
          <span className="font-sans font-extrabold text-xl sm:text-2xl md:text-3xl tracking-wider text-white group-hover:text-gold-500 transition-colors duration-200">
            PLAN B
          </span>
          <span className="font-sans font-light text-[11px] tracking-[0.3em] text-white/60 uppercase">
            Wealth Summit
          </span>
          <span className="font-sans text-[10px] tracking-[0.15em] text-gold-500/90 uppercase mt-0.5">
            Hosted by {EVENT.host}
          </span>
        </a>

        {/* Right nav links + CTA */}
        <div className="hidden md:flex items-center gap-6">
          {RIGHT_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wider text-white/70 hover:text-gold-500 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#apply"
            className="btn-premium text-white font-semibold text-sm px-7 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-gold-md"
          >
            Apply Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-3 -mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-navy-950/98 backdrop-blur-xl border-t border-white/5 px-4 py-4 space-y-0">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-medium text-white/80 active:text-gold-500 transition-colors py-4 min-h-[48px] flex items-center"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#apply"
            onClick={() => setMobileOpen(false)}
            className="block text-center btn-premium text-white font-semibold text-sm px-6 py-4 rounded-lg mt-4 min-h-[48px] flex items-center justify-center"
          >
            Apply Now
          </a>
        </div>
      )}
    </nav>
  );
}
