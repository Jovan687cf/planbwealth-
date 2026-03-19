"use client";

import { motion } from "framer-motion";
import { MapPin, Building, Phone, Mail } from "lucide-react";
import { EVENT, IMAGES } from "@/lib/constants";

const VENUE_INFO = [
  { icon: Building, label: "Venue", value: "Private Venue, Zurich" },
  { icon: MapPin, label: "Address", value: "Financial District, Zurich, CH" },
  { icon: Phone, label: "Phone", value: "+41 XX XXX XX XX" },
  { icon: Mail, label: "Email", value: EVENT.email },
];

export default function VenueSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Text section with bg image */}
      <div className="relative py-16 sm:py-20 md:py-24 lg:py-32">
        <img
          src={IMAGES.zurich}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/75" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="section-label mb-6">The Setting</p>
            <h2 className="display-lg heading-mixed mb-8">
              <strong>Zurich.</strong> Where Serious
              <br />
              <strong className="accent">Wealth Strategy</strong> Happens.
            </h2>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                There is a reason the world&apos;s most sophisticated financial
                institutions call Zurich home. Stability. Discretion. Expertise.
              </p>
              <p>
                For three days, you will be in the city that has shaped global
                wealth management for centuries. Surrounded by the people and
                knowledge to build your own international strategy.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Dark map placeholder */}
      <div className="relative h-[250px] sm:h-[300px] md:h-[400px] bg-navy-900">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(212,160,23,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center shadow-gold-lg">
            <MapPin size={24} className="text-navy-950" />
          </div>
          <div className="mt-3 text-white font-serif font-semibold text-lg">
            Zurich, Switzerland
          </div>
          <div className="text-gray-400 text-sm mt-1">
            Nearest airport: ZRH
          </div>
        </div>
      </div>

      {/* Venue info row */}
      <div className="bg-navy-900 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {VENUE_INFO.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-gold-500" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500 mb-0.5">{label}</p>
                  <p className="text-white text-sm font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
