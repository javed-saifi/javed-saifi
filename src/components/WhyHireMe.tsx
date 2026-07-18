"use client";

import { motion } from "framer-motion";
import { whyHireMeData } from "@/data/portfolioData";
import { CheckCircle2 } from "lucide-react";

export default function WhyHireMe() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="relative py-24 overflow-hidden max-w-7xl mx-auto px-6 md:px-12">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-accent/5 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-start mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-4"
        >
          <span className="w-8 h-[1px] bg-accent" />
          <span className="text-xs uppercase tracking-widest text-accent font-medium font-display">
            Value Propositions
          </span>
        </motion.div>

        <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mb-4">
          Why Hire Me?
        </h2>
        <p className="text-zinc-400 font-light text-sm max-w-md">
          I don't just develop Shopify stores—I solve business problems. By combining custom development, performance optimization, accessibility (WCAG), and conversion-focused features, I help brands deliver seamless shopping experiences that drive customer engagement and increase online sales.
        </p>
      </div>

      {/* Value Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {whyHireMeData.map((item) => (
          <motion.div
            key={item.title}
            variants={itemVariants}
            className="group relative rounded-2xl p-5 bg-white/[0.01] border border-white/5 hover:border-white/15 hover:bg-white/[0.03] transition-all duration-300 flex flex-col justify-between h-full"
          >
            {/* Glossy card lines */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:via-white/10 transition-colors" />

            <div className="flex items-start gap-3.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm sm:text-base font-display font-bold text-white mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-500 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>

            {/* Accent gradient dot indicator */}
            <div className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-accent/20 group-hover:bg-accent/60 transition-colors duration-300" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
