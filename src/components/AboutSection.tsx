"use client";

import { motion } from "framer-motion";
import { EVENT } from "@/lib/constants";

export default function AboutSection() {
  return (
    <section id="about" className="section-spotlight bg-navy-950 py-16 sm:py-20 md:py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-label mb-6">Hosted by {EVENT.host}</p>
          <h2 className="display-lg heading-mixed mb-8">
            Not Another <strong>Conference.</strong>{" "}
            <strong>A Private</strong> Wealth <strong className="accent">Forum.</strong>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-6">
            The {EVENT.name} is a private wealth forum hosted by <strong className="text-gold-500">{EVENT.host}</strong>.
          </p>
          <div className="space-y-4 text-gray-300 text-lg leading-relaxed mb-10">
            <p>
              You have been to conferences. Hundreds of people. Surface-level
              panels. Speakers who spend half their time pitching services.
            </p>
            <p className="text-white font-medium">This is not that.</p>
            <p>
              The Plan B Wealth Summit puts 20 serious individuals in one room
              with practitioners who build international strategies every day.
              No expo hall. No vendor booths. No filler.
            </p>
          </div>
          <a
            href="#apply"
            className="btn-premium inline-flex items-center justify-center gap-2 text-white font-semibold px-8 py-4 min-h-[48px] rounded-lg transition-all duration-200"
          >
            Apply Now
            <span aria-hidden="true">&rarr;</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
