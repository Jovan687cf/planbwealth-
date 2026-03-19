import { ArrowRight } from "lucide-react";
import { EVENT, IMAGES } from "@/lib/constants";

export default function Footer() {
  return (
    <>
      {/* Pre-footer CTA with background image */}
      <div className="relative py-14 sm:py-20 md:py-28 overflow-hidden">
        <img
          src={IMAGES.ctaFooter}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/70" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="display-md text-white mb-5 sm:mb-6 text-xl sm:text-2xl md:text-3xl">
            Your Plan B Starts in Zurich. May 20-23, 2026.
          </h2>
          <a
            href="#apply"
            className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-semibold px-8 sm:px-10 py-4 min-h-[48px] rounded-lg hover:border-white/70 hover:bg-white/5 transition-all duration-300 text-base sm:text-lg"
          >
            Apply Now
            <ArrowRight size={20} />
          </a>
        </div>
      </div>

      {/* FAQ link strip — premium accent */}
      <div className="relative py-5 sm:py-6 overflow-hidden">
        <div className="absolute inset-0 bg-navy-900" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/[0.03] via-transparent to-gold-500/[0.03]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <a
            href="#faq"
            className="inline-flex items-center justify-center gap-2 text-gold-200 text-sm font-semibold tracking-[0.12em] uppercase hover:text-white transition-all min-h-[48px] group"
          >
            Have Questions? Read Our FAQ
            <ArrowRight size={16} className="text-gold-400 group-hover:text-gold-300 group-hover:translate-x-0.5 transition-all" />
          </a>
        </div>
      </div>

      {/* Footer proper */}
      <footer className="bg-navy-900 border-t border-white/5 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {/* Logo */}
            <div>
              <a href="#" className="flex items-baseline gap-2">
                <span className="font-serif font-bold text-xl text-white">
                  PLAN B
                </span>
                <span className="font-sans font-light text-sm tracking-[0.2em] text-white/70">
                  WEALTH SUMMIT
                </span>
              </a>
              <p className="text-sm text-gray-400 mt-3 max-w-xs">
                Hosted by <span className="text-gold-500 font-medium">{EVENT.host}</span>. An exclusive private wealth forum for those who take their future seriously.
              </p>
            </div>

            {/* Nav links */}
            <div className="flex flex-col items-start md:items-center gap-1">
              {["About", "Tracks", "Details", "FAQ"].map(
                (link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-gray-400 hover:text-gold-500 transition-colors py-2 min-h-[44px] flex items-center"
                  >
                    {link}
                  </a>
                )
              )}
            </div>

            {/* Social + contact */}
            <div className="flex flex-col items-start md:items-end gap-4">
              <a
                href={`mailto:${EVENT.email}`}
                className="text-sm text-gray-400 hover:text-gold-500 transition-colors py-2 min-h-[44px] flex items-center"
              >
                {EVENT.email}
              </a>
              <div className="flex gap-3">
                {["Instagram", "LinkedIn", "X"].map((social) => (
<span
                  key={social}
                  className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-white/10 flex items-center justify-center text-xs text-gray-400 hover:border-gold-500/30 hover:text-gold-500 transition-all cursor-pointer"
                >
                    {social[0]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/5">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500 text-center sm:text-left">
            <p>&copy; {new Date().getFullYear()} Plan B Wealth Summit, hosted by {EVENT.host}. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-gray-300 transition-colors py-2 min-h-[44px] flex items-center justify-center sm:justify-start">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors py-2 min-h-[44px] flex items-center justify-center sm:justify-start">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
