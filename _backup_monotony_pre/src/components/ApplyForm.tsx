"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import { EVENT } from "@/lib/constants";

export default function ApplyForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setSubmitted(true);
  }

  return (
    <section id="apply" className="section-spotlight bg-navy-900 py-16 sm:py-20 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 max-w-5xl mx-auto">
          {/* Left — Display heading */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label mb-6">Register Now</p>
            <h2 className="display-xl heading-mixed mb-6 sm:mb-8">
              <strong>Secure Your</strong> Spot{" "}
              <strong className="accent">at the Summit.</strong>
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              The Plan B Wealth Summit is not for everyone. It is for
              high-net-worth individuals who are done researching and ready to
              act. If you are serious about building an international strategy
              that protects your assets, your mobility, and your family, this is
              where it begins.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8">
              In three days, you will have a documented Plan B: a specific
              citizenship pathway, an asset protection structure, a banking
              strategy, a real estate shortlist, and a portfolio framework.
            </p>
            <div className="flex items-center gap-4">
              <span className="font-serif font-bold text-5xl text-gold-500">
                20
              </span>
              <span className="text-gray-400 text-sm leading-tight">
                spots
              </span>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {submitted ? (
              <div className="border border-gold-500/25 rounded-2xl p-8 text-center bg-navy-950/50">
                <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
                  <ArrowRight size={28} className="text-gold-500" />
                </div>
                <h3 className="font-serif font-semibold text-2xl text-white mb-3">
                  Application Received
                </h3>
                <p className="text-gray-300 mb-2">
                  We will contact you within 48 hours. If approved, you will
                  receive event details, a preparation guide, and a personal
                  onboarding call.
                </p>
                <p className="text-gray-400 text-sm">
                  Questions? Reach us at{" "}
                  <a
                    href={`mailto:${EVENT.email}`}
                    className="text-gold-500 hover:text-gold-400 transition-colors"
                  >
                    {EVENT.email}
                  </a>
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="border border-white/10 rounded-2xl p-5 sm:p-6 md:p-8 space-y-4 sm:space-y-5 bg-navy-950/40"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="first-name" className="block text-sm font-medium text-gray-400 mb-1.5">
                      First Name
                    </label>
                    <input
                      id="first-name"
                      name="firstName"
                      type="text"
                      required
                      className="w-full bg-navy-950/80 border border-white/10 rounded-lg px-4 py-3.5 min-h-[48px] text-white placeholder:text-gray-500 focus:border-gold-500 focus:outline-none focus:shadow-gold-focus transition-all text-base"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="last-name" className="block text-sm font-medium text-gray-400 mb-1.5">
                      Last Name
                    </label>
                    <input
                      id="last-name"
                      name="lastName"
                      type="text"
                      required
                      className="w-full bg-navy-950/80 border border-white/10 rounded-lg px-4 py-3.5 min-h-[48px] text-white placeholder:text-gray-500 focus:border-gold-500 focus:outline-none focus:shadow-gold-focus transition-all text-base"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full bg-navy-950/80 border border-white/10 rounded-lg px-4 py-3.5 min-h-[48px] text-white placeholder:text-gray-500 focus:border-gold-500 focus:outline-none focus:shadow-gold-focus transition-all text-base"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-400 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="w-full bg-navy-950/80 border border-white/10 rounded-lg px-4 py-3.5 min-h-[48px] text-white placeholder:text-gray-500 focus:border-gold-500 focus:outline-none focus:shadow-gold-focus transition-all text-base"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label htmlFor="goals" className="block text-sm font-medium text-gray-400 mb-1.5">
                    What do you hope to gain from the summit?
                  </label>
                  <textarea
                    id="goals"
                    name="goals"
                    rows={3}
                    className="w-full bg-navy-950/80 border border-white/10 rounded-lg px-4 py-3.5 min-h-[120px] text-white placeholder:text-gray-500 focus:border-gold-500 focus:outline-none focus:shadow-gold-focus transition-all resize-none text-base"
                    placeholder="Brief description of your goals..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-premium w-full text-white font-semibold py-4 min-h-[52px] rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-gold-md disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2 text-base sm:text-lg"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Request Your Seat"
                  )}
                </button>

                <div className="text-sm text-gray-400 space-y-1 pt-2">
                  <p>
                    We respond to all applications within 48 hours. If approved,
                    you will receive event details, a preparation guide, and a
                    personal onboarding call.
                  </p>
                  <p className="text-gray-500 text-xs mt-2">
                    Your information is kept strictly confidential.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
