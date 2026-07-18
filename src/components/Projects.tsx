"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData } from "@/data/portfolioData";
import { ExternalLink, Check, Filter } from "lucide-react";
import Image from "next/image";

const categories = [
  { name: "All Work", value: "all" },
  { name: "Shopify Liquid", value: "shopify" },
  { name: "Frontend", value: "frontend" },
  { name: "Accessibility", value: "accessibility" },
  { name: "Performance", value: "performance" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const cardRefs = useRef<{[key: string]: HTMLDivElement | null}>({});

  const filteredProjects = projectsData.filter((p) => {
    if (activeFilter === "all") return true;
    return p.category === activeFilter;
  });

  const getProjectImage = (title: string) => {
    const t = title.toLowerCase();
    if (
      t.includes("samsung") || 
      t.includes("sony")
    ) {
      return "/project-perf.png";
    }
    return "/project-shopify.png";
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    const card = cardRefs.current[id];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Tilt calculations
    const rotateX = -(y - rect.height / 2) / 25;
    const rotateY = (x - rect.width / 2) / 25;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
    card.style.setProperty("--glow-opacity", `1`);
  };

  const handleMouseLeave = (id: string) => {
    const card = cardRefs.current[id];
    if (!card) return;

    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    card.style.setProperty("--glow-opacity", `0`);
  };

  return (
    <section
      id="projects"
      className="relative py-24 overflow-hidden max-w-7xl mx-auto px-6 md:px-12"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-secondary/5 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col gap-6 mb-16">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-4"
          >
            <span className="w-8 h-[1px] bg-[#06B6D4]" />
            <span className="text-xs uppercase tracking-widest text-[#06B6D4] font-medium font-display">
              Production Code
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-zinc-400 font-light text-sm max-w-3xl leading-relaxed">
            Worked on multiple production Shopify stores across different industries, delivering custom theme development, Shopify Plus solutions, performance optimization, accessibility (WCAG/ADA), CRO-focused enhancements, and scalable eCommerce features. Built custom cart drawers, PDP enhancements, collection page improvements, AJAX functionality, Metafields & Metaobjects integrations, and third-party app integrations to improve user experience and increase conversions.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap gap-2 p-1 bg-white/[0.02] border border-white/5 rounded-2xl md:rounded-full backdrop-blur-sm self-start">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`relative px-4 py-2 rounded-xl md:rounded-full text-[11px] font-display tracking-widest uppercase transition-colors duration-300 cursor-none ${
                activeFilter === cat.value ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              {activeFilter === cat.value && (
                <motion.span
                  layoutId="activeFilterIndicator"
                  className="absolute inset-0 bg-[#4F46E5]/20 border border-[#4F46E5]/40 rounded-xl md:rounded-full -z-10 shadow-[0_0_15px_rgba(79,70,229,0.2)]"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                />
              )}
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              ref={(el) => {
                cardRefs.current[project.id] = el;
              }}
              onMouseMove={(e) => handleMouseMove(e, project.id)}
              onMouseLeave={() => handleMouseLeave(project.id)}
              className="group relative rounded-[2rem] glass-interactive overflow-hidden flex flex-col justify-between h-full cursor-none"
            >
              {/* Image Banner Container */}
              <div className="relative h-48 sm:h-64 w-full overflow-hidden border-b border-white/5 bg-zinc-950">
                <Image
                  src={getProjectImage(project.title)}
                  alt={`${project.title} Preview Image`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                
                {/* Visual Glass overlays on Image */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/30" />
              </div>

              {/* Text Information Payload */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between relative z-10">
                <div>
                  {/* Tech stack chips */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md border border-white/10 bg-zinc-900/60 backdrop-blur-sm text-[8px] font-mono tracking-widest text-[#06B6D4] uppercase font-bold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-secondary transition-all">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Bullet points mapping */}
                  <h4 className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase mb-3 font-bold">
                    Key Features Mocked/Built:
                  </h4>
                  <ul className="space-y-2 mb-6">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs text-zinc-400 font-light"
                      >
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA Trigger */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-widest text-zinc-600 uppercase">
                    Status: Verified Production
                  </span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-[#06B6D4] hover:text-white font-display font-bold tracking-widest uppercase transition-colors cursor-none z-20 relative"
                  >
                    View Details <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>

              {/* In-Card Radial Gradient Hover Glow */}
              <div className="absolute inset-0 bg-radial-gradient(circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(255,255,255,0.04), transparent 45%) z-0 opacity-var(--glow-opacity, 0) transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
