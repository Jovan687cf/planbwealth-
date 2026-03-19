"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Shield, Landmark, Building2, BarChart3 } from "lucide-react";
import { TRACKS, IMAGES, TRACK_IMAGE_KEYS } from "@/lib/constants";

const iconMap = { Globe, Shield, Landmark, Building2, BarChart3 };

function TrackCard({
  track,
  icon,
  imgKey,
  index,
}: {
  track: (typeof TRACKS)[0];
  icon: keyof typeof iconMap;
  imgKey: (typeof TRACK_IMAGE_KEYS)[number];
  index: number;
}) {
  const [imgError, setImgError] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const Icon = iconMap[icon];

  return (
    <motion.div
      onClick={() => setExpanded((e) => !e)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="track-card-premium group relative h-[240px] sm:h-[280px] md:h-[320px] rounded-2xl overflow-hidden border border-white/[0.08] hover:border-gold-500/25 hover:-translate-y-1 transition-all duration-500 cursor-pointer"
    >
      {/* Background — image or gradient fallback */}
      <div className="absolute inset-0 z-0">
        {!imgError ? (
          <img
            src={IMAGES.tracks[imgKey]}
            alt=""
            aria-hidden
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-900 to-gold-500/10"
            aria-hidden
          />
        )}
      </div>
      {/* Gradient overlay — ensures text readability */}
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/20"
        aria-hidden
      />
      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end p-3 sm:p-4 md:p-6">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl border border-gold-500/40 bg-gold-500/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:border-gold-500/60 group-hover:bg-gold-500/15 transition-all duration-500">
          <Icon size={20} className="text-gold-500 w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.5} />
        </div>
        <h3 className="font-sans font-semibold text-base sm:text-xl md:text-2xl text-white mb-1.5 sm:mb-2">
          {track.title}
        </h3>
        <p className={`text-gray-300 text-xs sm:text-sm leading-relaxed transition-all duration-300 ${expanded ? "line-clamp-none max-h-20 sm:max-h-24 overflow-y-auto overscroll-contain md:max-h-none" : "line-clamp-2 md:group-hover:line-clamp-none"}`}>
          {track.description}
        </p>
      </div>
      {/* Hover accent overlay */}
      <div
        className="absolute inset-0 z-[2] bg-gold-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        aria-hidden
      />
    </motion.div>
  );
}

export default function LearningTracks() {
  return (
    <section id="tracks" className="tracks-section-premium section-spotlight relative py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <p className="section-label mb-6">The Curriculum</p>
          <h2 className="display-lg heading-mixed">
            Five <strong>Tracks.</strong> One <strong>Complete</strong>{" "}
            <strong className="accent">Strategy.</strong>
          </h2>
          <p className="text-gray-300 text-lg max-w-xl mx-auto mt-6">
            Each track is led by a subject-matter expert. You get implementable
            strategies, not theory.
          </p>
        </motion.div>

        {/* Top row: 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-4 sm:mb-6 lg:mb-8">
          {TRACKS.slice(0, 3).map((track, i) => (
            <TrackCard
              key={track.title}
              track={track}
              icon={track.icon as keyof typeof iconMap}
              imgKey={TRACK_IMAGE_KEYS[i]}
              index={i}
            />
          ))}
        </div>

        {/* Bottom row: 2 cards centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 lg:max-w-[calc(66.666%+1rem)] lg:mx-auto">
          {TRACKS.slice(3).map((track, i) => (
            <TrackCard
              key={track.title}
              track={track}
              icon={track.icon as keyof typeof iconMap}
              imgKey={TRACK_IMAGE_KEYS[i + 3]}
              index={i + 3}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
