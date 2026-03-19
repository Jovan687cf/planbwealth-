"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Presentation, Crown, Clock, Tag } from "lucide-react";
import { EVENT_DETAILS } from "@/lib/constants";

const iconMap = { Calendar, MapPin, Presentation, Crown, Clock, Tag };

export default function EventDetails() {
  return (
    <section id="details" className="details-section-premium section-spotlight relative overflow-hidden py-16 sm:py-20 md:py-24 lg:py-32">
      {/* Grid background — accent color, fades behind content */}
      <div className="details-grid-bg absolute inset-0" aria-hidden />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <p className="section-label mb-6">Event Details</p>
          <h2 className="display-lg heading-mixed">
            Three Days That <strong>Change</strong>{" "}
            <strong className="accent">Everything.</strong>
          </h2>
        </motion.div>

        {/* Mobile: vertical timeline */}
        <div className="relative max-w-3xl mx-auto md:hidden">
          <div className="absolute left-[23px] sm:left-[27px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-gold-500/40 to-transparent" />
          {EVENT_DETAILS.map((detail, i) => {
            const Icon = iconMap[detail.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={detail.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative flex items-start gap-4 sm:gap-6 mb-10 sm:mb-14 last:mb-0 pl-16 sm:pl-20"
              >
                <div className="absolute left-0 timeline-date-circle z-10 w-12 h-12 sm:w-14 sm:h-14 text-sm sm:text-base">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Icon size={18} className="text-gold-500" strokeWidth={1.5} />
                    <h3 className="font-serif font-semibold text-lg text-white">
                      {detail.label}
                    </h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    {detail.content}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block relative max-w-7xl mx-auto w-full">
          {/* Horizontal line */}
          <div className="absolute left-0 right-0 top-7 h-0.5 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
          <div className="flex justify-between gap-6 lg:gap-10">
            {EVENT_DETAILS.map((detail, i) => {
              const Icon = iconMap[detail.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={detail.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="relative flex flex-col items-center flex-1 min-w-0 px-2"
                >
                  <div className="timeline-date-circle z-10 w-14 h-14 text-base mb-6 flex-shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Icon size={16} className="text-gold-500 flex-shrink-0" strokeWidth={1.5} />
                      <h3 className="font-sans font-semibold text-sm text-white">
                        {detail.label}
                      </h3>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {detail.content}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <a
            href="#apply"
            className="btn-premium inline-flex items-center justify-center gap-2 text-white font-semibold px-8 sm:px-10 py-4 min-h-[48px] rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-gold-md text-base sm:text-lg"
          >
            Apply Now
          </a>
        </div>
      </div>
    </section>
  );
}
