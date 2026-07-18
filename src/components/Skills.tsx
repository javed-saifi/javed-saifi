"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { skillCategories } from "@/data/portfolioData";
import { Code, Layout, Gauge, Accessibility, Library, Wrench } from "lucide-react";

const getIcon = (title: string) => {
  switch (title) {
    case "Shopify":
      return <Code className="w-5 h-5 text-emerald-400" />;
    case "Frontend":
      return <Layout className="w-5 h-5 text-primary" />;
    case "Performance":
      return <Gauge className="w-5 h-5 text-[#06B6D4]" />;
    case "Accessibility":
      return <Accessibility className="w-5 h-5 text-violet-400" />;
    case "Libraries":
      return <Library className="w-5 h-5 text-accent" />;
    case "Tools":
      return <Wrench className="w-5 h-5 text-zinc-400" />;
    default:
      return <Code className="w-5 h-5 text-white" />;
  }
};

const cardProgressiveGlow = (e: React.MouseEvent<HTMLDivElement>) => {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  card.style.setProperty("--mouse-x", `${x}px`);
  card.style.setProperty("--mouse-y", `${y}px`);
  card.style.setProperty("--glow-opacity", `1`);
};

const cardGlowLeave = (e: React.MouseEvent<HTMLDivElement>) => {
  const card = e.currentTarget;
  card.style.setProperty("--glow-opacity", `0`);
};

export default function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section
      id="skills"
      className="relative py-24 overflow-hidden max-w-7xl mx-auto px-6 md:px-12"
    >
      {/* Accent Background Blobs */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-accent/5 blur-[130px] rounded-full pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-4"
        >
          <span className="w-4 h-[1px] bg-[#8B5CF6]" />
          <span className="text-xs uppercase tracking-widest text-[#8B5CF6] font-medium font-display">
            Technical Arsenal
          </span>
          <span className="w-4 h-[1px] bg-[#8B5CF6]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white"
        >
          Skills & Technologies
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-zinc-400 mt-4 max-w-md font-light text-sm"
        >
          Proven execution capabilities using specialized commerce web tools, focusing heavily on speed, code structure, and inclusive experiences.
        </motion.p>
      </div>

      {/* Grid of Glass Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
      >
        {skillCategories.map((category) => (
          <motion.div
            key={category.title}
            variants={cardVariants}
            onMouseMove={cardProgressiveGlow}
            onMouseLeave={cardGlowLeave}
            className="group relative rounded-2xl p-6 glass-interactive card-glow flex flex-col justify-start h-full cursor-none overflow-hidden"
          >
            {/* Glossy top borders */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-white/20 transition-all duration-300" />
            
            {/* Category header */}
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="p-2.5 rounded-xl border border-white/5 bg-white/[0.03] group-hover:bg-white/10 group-hover:border-white/10 transition-colors duration-300">
                {getIcon(category.title)}
              </div>
              <h3 className="text-lg font-display font-bold text-white tracking-wide">
                {category.title}
              </h3>
            </div>

            {/* Category skill list */}
            <ul className="space-y-3 relative z-10 flex-grow">
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-2.5 text-xs text-zinc-400 font-light group-hover/list:translate-x-1 transition-all duration-300"
                >
                  {/* Custom Dot indicator */}
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-accent opacity-65" />
                  <span className="group-hover:text-zinc-200 transition-colors duration-200">{skill}</span>
                </li>
              ))}
            </ul>

            {/* Glowing background hint inside card */}
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-colors" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
