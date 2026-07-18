"use client";

import { motion } from "framer-motion";
import { educationData } from "@/data/portfolioData";
import { GraduationCap, Landmark } from "lucide-react";

export default function Education() {
  return (
    <section className="relative py-24 overflow-hidden max-w-7xl mx-auto px-6 md:px-12">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/5 blur-[125px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-start mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-4"
        >
          <span className="w-8 h-[1px] bg-secondary" />
          <span className="text-xs uppercase tracking-widest text-secondary font-medium font-display">
            Education Credentials
          </span>
        </motion.div>

        <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mb-4">
          Higher Education
        </h2>
      </div>

      {/* Grid of Degrees */}
      <div className="grid grid-cols-1 gap-8 max-w-xl mx-auto">
        {educationData.map((edu, idx) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="group relative rounded-25 p-6 glass-interactive cursor-none overflow-hidden"
          >
            {/* Top edge gradient reflection */}
            <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#06B6D4]/20 to-transparent" />

            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-xl border border-white/5 bg-white/[0.02] group-hover:bg-[#06B6D4]/10 group-hover:border-[#06B6D4]/20 transition-all duration-300">
                <GraduationCap className="w-6 h-6 text-[#06B6D4]" />
              </div>
              <Landmark className="w-5 h-5 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
            </div>

            <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-secondary transition-all">
              {edu.degree}
            </h3>

            <p className="text-xs sm:text-sm font-display text-zinc-400 font-medium mb-4">
              {edu.institution}
            </p>

            <span className="text-xs text-zinc-500 font-light block border-t border-white/5 pt-4">
              {edu.board}
            </span>

            {/* Glowing spot inside education card */}
            <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-secondary/5 rounded-full blur-xl group-hover:bg-secondary/15 transition-colors" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
