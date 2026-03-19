"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import CountdownTimer from "./CountdownTimer";
import { EVENT } from "@/lib/constants";

const lineVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const orbY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center overflow-hidden bg-navy-950"
    >
      {/* Zurich image — barely visible, accent-tinted highlights */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-center opacity-[0.04]"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1664459937096-d395cd77f8b8?w=1920&q=80)`,
            backgroundSize: "120%",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 mix-blend-overlay opacity-5"
          style={{ backgroundColor: "var(--color-gold-500)" }}
          aria-hidden
        />
      </div>

      {/* Diagonal dotted background pattern */}
      <div className="absolute inset-0 bg-dotted-diagonal" />

      {/* Floating blurred orbs — parallax on scroll */}
      <motion.div className="absolute inset-0" style={{ y: orbY }}>
        <div className="hero-orb hero-orb--1" aria-hidden="true" />
        <div className="hero-orb hero-orb--2" aria-hidden="true" />
        <div className="hero-orb hero-orb--3" aria-hidden="true" />
        <div className="hero-orb hero-orb--4" aria-hidden="true" />
        <div className="hero-orb hero-orb--5" aria-hidden="true" />
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950 to-transparent z-10" />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-32 pb-28 sm:pt-44 sm:pb-36 md:pt-64 md:pb-56 w-full"
        style={{ y: contentY }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* LEFT — Text content (centered on mobile) */}
          <motion.div
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
            }}
          >
            <motion.p
              className="section-label mb-4 sm:mb-6 tracking-[0.25em] text-sm sm:text-[0.8125rem]"
              variants={fadeUp}
            >
              Hosted by <span className="text-gold-500 font-semibold">{EVENT.host}</span>
            </motion.p>

            <motion.h1
              className="hero-heading heading-mixed mb-5 sm:mb-8 leading-[1.05]"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.15 } },
              }}
            >
              <motion.span className="block" variants={lineVariant}>
                Your <strong className="accent">Plan B.</strong>
              </motion.span>
              <motion.span className="block" variants={lineVariant}>
                <strong>Built in Three Days.</strong>
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl sm:text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed mb-6 sm:mb-10 mx-auto lg:mx-0"
              variants={fadeUp}
            >
              Over three focused days in Zurich, this private forum gives you everything you need to build a serious Plan B.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
              variants={fadeUp}
            >
              <a
                href="#apply"
                className="btn-premium inline-flex items-center justify-center gap-2 text-white font-semibold px-8 sm:px-10 py-4 min-h-[48px] rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-gold-lg text-sm uppercase tracking-wider"
              >
                Apply Now
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-semibold px-8 sm:px-10 py-4 min-h-[48px] rounded-lg hover:border-white/60 hover:bg-white/5 transition-all duration-300 text-sm uppercase tracking-wider"
              >
                Learn More
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT — Location + Countdown (centered on mobile, below left) */}
          <motion.div
            className="flex flex-col items-center text-center lg:items-end lg:text-right"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.15, delayChildren: 0.6 } },
            }}
          >
            {/* Large location */}
            <motion.div className="mb-6 sm:mb-10" variants={fadeUp}>
              <div className="flex items-center justify-center lg:justify-end gap-3 mb-3">
                <MapPin
                  size={24}
                  className="text-gold-500"
                  strokeWidth={1.5}
                />
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
                  Location
                </span>
              </div>
              <h2 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1]">
                Zurich,
              </h2>
              <h2 className="font-sans font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white/60 leading-[1.1]">
                Switzerland
              </h2>
            </motion.div>

            <motion.p
              className="section-label mb-6 sm:mb-8 tracking-[0.2em]"
              variants={fadeUp}
            >
              {EVENT.date}
            </motion.p>

            {/* Countdown Timer */}
            <motion.div variants={fadeUp}>
              <CountdownTimer />
            </motion.div>

            {/* Price */}
            <motion.p
              className="section-label mt-6 sm:mt-8 tracking-[0.2em]"
              variants={fadeUp}
            >
              {EVENT.price} per attendee
            </motion.p>
          </motion.div>
        </div>
      </motion.div>

      {/* Social icons — bottom right */}
      <div className="absolute bottom-8 right-8 z-10 hidden lg:flex flex-col gap-3">
        {["IG", "LI", "X"].map((social) => (
          <span
            key={social}
            className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-xs text-white/50 hover:border-gold-500/40 hover:text-gold-500 transition-all cursor-pointer"
          >
            {social}
          </span>
        ))}
      </div>
    </section>
  );
}
