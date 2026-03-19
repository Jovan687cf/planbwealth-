"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { DIFFERENTIATORS } from "@/lib/constants";

export default function WhySetsUsApart() {
  return (
    <section className="section-spotlight py-16 sm:py-20 md:py-24 lg:py-32 bg-navy-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto"
        >
          <p className="section-label mb-6">The Difference</p>
          <h2 className="display-lg heading-mixed mb-10 sm:mb-12 md:mb-16">
            Why <strong>Serious People</strong>
            <br />
            Choose <strong className="accent">This Room.</strong>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-16 gap-y-8 sm:gap-y-10 max-w-5xl mx-auto">
          {DIFFERENTIATORS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-5"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center mt-0.5">
                <Check size={20} className="text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="font-sans font-semibold text-lg sm:text-xl text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
