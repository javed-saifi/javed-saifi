"use client";

import { motion } from "framer-motion";
import { servicesData } from "@/data/portfolioData";
import { ShoppingBag, Eye, Gauge, ShoppingCart, Cpu, Settings, TrendingUp, ShieldCheck, Accessibility } from "lucide-react";

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case "ShopifyIcon":
      return <ShoppingBag className="w-6 h-6 text-[#06B6D4]" />;
    case "AccessibilityIcon":
      return <Eye className="w-6 h-6 text-emerald-400" />;
    case "PerformanceIcon":
      return <Gauge className="w-6 h-6 text-violet-400" />;
    case "CartIcon":
      return <ShoppingCart className="w-6 h-6 text-primary" />;
    case "JsIcon":
      return <Cpu className="w-6 h-6 text-amber-400" />;
    case "CustomIcon":
      return <Settings className="w-6 h-6 text-pink-400" />;
    case "CroIcon":
      return <TrendingUp className="w-6 h-6 text-amber-400" />;
    case "QaIcon":
      return <ShieldCheck className="w-6 h-6 text-sky-400" />;
    case "AccessibilityTestingIcon":
      return <Accessibility className="w-6 h-6 text-teal-400" />;
    default:
      return <ShoppingBag className="w-6 h-6 text-white" />;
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

export default function Services() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section
      id="services"
      className="relative py-24 overflow-hidden max-w-7xl mx-auto px-6 md:px-12"
    >
      {/* Background Gradients */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-primary/5 blur-[160px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-4"
        >
          <span className="w-4 h-[1px] bg-primary" />
          <span className="text-xs uppercase tracking-widest text-primary font-medium font-display">
            Offerings
          </span>
          <span className="w-4 h-[1px] bg-primary" />
        </motion.div>

        <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mb-4">
          Services Offered
        </h2>
        <p className="text-zinc-400 max-w-md font-light text-sm">
          Specialized end-to-end commerce development solutions engineered specifically for high-conversion retail brands.
        </p>
      </div>

      {/* Grid of Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {servicesData.map((service, idx) => (
          <motion.div
            key={service.title}
            variants={cardVariants}
            onMouseMove={cardProgressiveGlow}
            onMouseLeave={cardGlowLeave}
            className="group relative rounded-2xl p-6 glass-interactive card-glow flex flex-col justify-start h-full cursor-none overflow-hidden"
          >
            {/* Glossy top border */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:via-white/15 transition-all duration-300" />

            <div className="flex items-center justify-between mb-6 relative z-10">
              <div className="p-3 rounded-xl border border-white/5 bg-white/[0.02] group-hover:bg-white/10 group-hover:border-white/10 transition-colors duration-300">
                {getServiceIcon(service.icon)}
              </div>
              <span className="text-[10px] font-mono text-zinc-600 tracking-wider">
                0{idx + 1} // UNIT
              </span>
            </div>

            <h3 className="text-lg font-display font-bold text-white mb-3 tracking-wide relative z-10">
              {service.title}
            </h3>

            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed relative z-10 flex-grow">
              {service.description}
            </p>

            <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-secondary/5 rounded-full blur-xl group-hover:bg-secondary/10 transition-colors" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
