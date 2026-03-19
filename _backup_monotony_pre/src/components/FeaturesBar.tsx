"use client";

import { motion } from "framer-motion";
import { Users, GraduationCap, Shield, Target } from "lucide-react";
import { FEATURES } from "@/lib/constants";

const iconMap = { Users, GraduationCap, Shield, Target };

export default function FeaturesBar() {
  return (
    <section className="features-bar-premium relative overflow-hidden py-16 sm:py-20 md:py-24 lg:py-32">
      {/* Layered background — grid + ambient glow */}
      <div className="features-grid-bg absolute inset-0" aria-hidden />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-gold-500/[0.06] blur-[140px] pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute top-0 left-1/4 w-[400px] h-[300px] rounded-full bg-gold-500/[0.03] blur-[100px] pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute bottom-0 right-1/4 w-[350px] h-[250px] rounded-full bg-gold-500/[0.03] blur-[90px] pointer-events-none"
        aria-hidden
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="card-glow-border features-card-premium group relative rounded-2xl border border-white/[0.08] p-6 sm:p-8 hover:border-gold-500/25 hover:-translate-y-1 transition-all duration-500"
              >
                {/* Top accent line — visible on hover */}
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gold-500/10 border border-gold-500/25 flex items-center justify-center mb-6 group-hover:bg-gold-500/15 group-hover:border-gold-500/35 group-hover:shadow-[0_0_24px_rgba(139,92,246,0.15)] transition-all duration-500">
                  <Icon size={24} className="text-gold-500" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="font-sans font-semibold text-lg text-white mb-3 tracking-tight">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Corner glow on hover */}
                <div
                  className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gold-500/8 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  aria-hidden
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
