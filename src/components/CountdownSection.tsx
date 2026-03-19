import { Calendar, MapPin } from "lucide-react";
import CountdownTimer from "./CountdownTimer";
import { EVENT } from "@/lib/constants";

export default function CountdownSection() {
  return (
    <section className="countdown-section-bg py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
        {/* Overline */}
        <p className="section-label mb-4 tracking-[0.25em]">
          Join Us for Our Upcoming Event
        </p>

        {/* Large heading */}
        <h2 className="display-lg text-white mb-12">
          Plan B Wealth Summit 2026
        </h2>

        {/* Countdown boxes */}
        <div className="flex justify-center mb-10">
          <CountdownTimer />
        </div>

        {/* Date + Location row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10 text-gray-300">
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-gold-500" />
            <span className="text-sm font-medium">{EVENT.date}</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-gold-500" />
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-gold-500" />
            <span className="text-sm font-medium">{EVENT.location}</span>
          </div>
        </div>

        {/* Dual CTA — ghost + filled (Eventify style) */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#details"
            className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-semibold px-10 py-4 rounded-lg hover:border-white/60 hover:bg-white/5 transition-all duration-300 text-sm uppercase tracking-wider"
          >
            View Details
          </a>
          <a
            href="#apply"
            className="inline-flex items-center justify-center gap-2 bg-gold-500 text-white font-semibold px-10 py-4 rounded-lg hover:bg-gold-400 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-gold-lg text-sm uppercase tracking-wider"
          >
            Apply Now
          </a>
        </div>
      </div>
    </section>
  );
}
