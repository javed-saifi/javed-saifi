"use client";

import { motion } from "framer-motion";
import { experienceData } from "@/data/portfolioData";
import { Calendar, Briefcase, Award } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 overflow-hidden max-w-7xl mx-auto px-6 md:px-12"
    >
      {/* Accent shadows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[160px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-start mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-4"
        >
          <span className="w-8 h-[1px] bg-primary" />
          <span className="text-xs uppercase tracking-widest text-primary font-medium font-display">
            Career Timeline
          </span>
        </motion.div>

        <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white">
          Work Experience
        </h2>
      </div>

      {/* Timeline Layout */}
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical Center Track line */}
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#4F46E5] via-[#8B5CF6] to-transparent -translate-x-1/2 z-0" />

        {experienceData.map((job, idx) => (
          <div key={job.company + idx} className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
            
            {/* Left Box (Date and Details) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="pl-12 sm:pl-0 sm:pr-12 sm:text-right flex flex-col justify-center items-start sm:items-end"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-[#06B6D4] tracking-widest uppercase mb-2">
                <Calendar className="w-3.5 h-3.5 sm:order-2" />
                {job.period}
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-1">
                {job.role}
              </h3>
              <div className="text-sm font-display text-zinc-400 font-medium">
                {job.company}
              </div>
            </motion.div>

            {/* Middle Node indicator bubble */}
            <div className="absolute left-4 sm:left-1/2 w-8 h-8 rounded-full border border-white/10 bg-zinc-950 flex items-center justify-center -translate-x-1/2 top-1 sm:top-1/2 sm:-translate-y-1/2 z-20 shadow-[0_0_20px_rgba(79,70,229,0.3)]">
              <Briefcase className="w-3.5 h-3.5 text-primary animate-pulse" />
            </div>

            {/* Right Box (Responsibilities list) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="pl-12 sm:pl-12 flex flex-col justify-center"
            >
              <div className="glass rounded-2xl p-6 border border-white/5 relative overflow-hidden backdrop-blur-md">
                {/* Glossy top border gradient helper */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#8B5CF6]/20 to-transparent" />
                
                <h4 className="text-xs font-mono tracking-widest text-[#8B5CF6] uppercase mb-4 flex items-center gap-1.5 font-bold">
                  <Award className="w-4 h-4 text-accent" /> Key Competencies & Responsibilities
                </h4>

                <ul className="space-y-4">
                  {job.responsibilities.map((resp, rid) => (
                    <li key={rid} className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        ))}
      </div>
    </section>
  );
}
