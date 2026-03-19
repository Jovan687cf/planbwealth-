"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/constants";

function FAQItem({
  id,
  question,
  answer,
  defaultOpen = false,
}: {
  id: number;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const questionId = `faq-q-${id}`;
  const answerId = `faq-a-${id}`;

  return (
    <div className="border-b border-white/8">
      <button
        id={questionId}
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 sm:py-6 min-h-[56px] text-left group"
        aria-expanded={open}
        aria-controls={answerId}
      >
        <span className="font-sans font-medium text-base sm:text-lg text-white pr-4 group-hover:text-gold-500 transition-colors">
          {question}
        </span>
        <ChevronDown
          size={20}
          className={`text-gold-500 flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        id={answerId}
        role="region"
        aria-labelledby={questionId}
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-gray-300 leading-relaxed pr-8">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <>
      {/* Gold gradient accent strip */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

      <section id="faq" className="bg-navy-950 py-16 sm:py-20 md:py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-10 sm:mb-12 md:mb-16"
          >
            <p className="section-label mb-6">Questions</p>
            <h2 className="display-md heading-mixed">
              Straight Answers to <strong>Serious</strong>{" "}
              <strong className="accent">Questions.</strong>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem
                key={item.question}
                id={i}
                question={item.question}
                answer={item.answer}
                defaultOpen={item.defaultOpen}
              />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
