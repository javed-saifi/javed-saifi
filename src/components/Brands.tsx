"use client";

import { motion } from "framer-motion";
import { ExternalLink, CheckCircle } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

interface BrandItem {
  name: string;
  url: string;
  role: string;
  preview: string;
  color: string;
}

const brands: BrandItem[] = [
  {
    name: "Nulo",
    url: "https://nulo.com/",
    role: "Subscriptions & AJAX Cart Flow",
    preview: "/project-shopify.png",
    color: "from-orange-500/10 to-transparent border-orange-500/20 text-orange-400",
  },
  {
    name: "Curry & Paxton",
    url: "https://www.curryandpaxton.com/",
    role: "Lens Selector & Bespoke PDP",
    preview: "/project-shopify.png",
    color: "from-amber-500/10 to-transparent border-amber-500/20 text-amber-400",
  },
  {
    name: "Kizen Skincare",
    url: "https://kizenskincare.com/",
    role: "Plus Checkout & Micro-animations",
    preview: "/project-shopify.png",
    color: "from-emerald-500/10 to-transparent border-emerald-500/20 text-emerald-400",
  },
  {
    name: "Perfumania",
    url: "https://perfumania.com/",
    role: "Plus Scripts Discount Automation",
    preview: "/project-shopify.png",
    color: "from-indigo-500/10 to-transparent border-indigo-500/20 text-indigo-400",
  },
  {
    name: "Aashirvaad Chakki",
    url: "https://aashirvaadchakki.com/",
    role: "Real-time Slot Delivery Calculator",
    preview: "/project-shopify.png",
    color: "from-red-500/10 to-transparent border-red-500/20 text-red-400",
  },
  {
    name: "Samsung Parts USA",
    url: "https://samsungpartsusa.com/",
    role: "99% ADA Accessibility Refactor",
    preview: "/project-perf.png",
    color: "from-blue-500/10 to-transparent border-blue-500/20 text-blue-400",
  },
  {
    name: "Sony Parts",
    url: "https://sonyparts.com/",
    role: "Speed Tuning & WCAG Compliance",
    preview: "/project-perf.png",
    color: "from-violet-500/10 to-transparent border-violet-500/20 text-violet-400",
  },
];

export default function Brands() {
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, name: string) => {
    const card = cardRefs.current[name];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--m-x", `${x}px`);
    card.style.setProperty("--m-y", `${y}px`);
    card.style.setProperty("--glow-op", `1`);
  };

  const handleMouseLeave = (name: string) => {
    const card = cardRefs.current[name];
    if (!card) return;
    card.style.setProperty("--glow-op", `0`);
  };

  return (
    <section id="brands" className="relative py-24 overflow-hidden max-w-7xl mx-auto px-6 md:px-12">
      {/* Ambience */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-primary/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      {/* Header */}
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
            Global Shopify Partners
          </span>
        </motion.div>
        
        <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mb-4">
          Brands & Stores I've Worked On
        </h2>
        <p className="text-zinc-500 font-light text-sm max-w-2xl leading-relaxed">
          Proudly built and optimized high-performance Shopify & Shopify Plus components, storefront templates, and core features for leading global businesses.
        </p>
      </div>

      {/* Brands Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {brands.map((brand, idx) => (
          <motion.div
            key={brand.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            ref={(el) => {
              cardRefs.current[brand.name] = el;
            }}
            onMouseMove={(e) => handleMouseMove(e, brand.name)}
            onMouseLeave={() => handleMouseLeave(brand.name)}
            className="group relative rounded-3xl p-6 glass-interactive overflow-hidden flex flex-col justify-between h-72 cursor-none border border-white/5 bg-zinc-950/20"
          >
            {/* Gradient glow accent topper */}
            <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r ${brand.color}`} />

            {/* Inner Content */}
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                {/* Brand Name styling */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-display font-bold tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-secondary transition-all">
                    {brand.name}
                  </span>
                  
                  <span className="px-2.5 py-1 rounded-md text-[8px] font-mono tracking-widest bg-zinc-900 border border-white/10 uppercase text-accent">
                    Shopify Live
                  </span>
                </div>
                
                {/* Role Description */}
                <div className="flex items-start gap-2.5 mt-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {brand.role}
                  </p>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[9px] font-mono tracking-widest text-zinc-600 uppercase">
                  Verified Storefront
                </span>
                
                <a
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-[#06B6D4] hover:text-white font-display font-bold tracking-widest uppercase transition-colors cursor-none z-20 relative"
                >
                  Visit Site <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

            {/* Behind-the-card image backdrop peek */}
            <div className="absolute right-0 bottom-0 w-36 h-28 opacity-10 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none -z-10 rounded-tl-2xl overflow-hidden">
              <Image
                src={brand.preview}
                alt={`${brand.name} Thumbnail`}
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>

            {/* Custom Mouse Tracking Radial Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--m-x,0px)_var(--m-y,0px),rgba(255,255,255,0.035),transparent_40%)] z-0 opacity-[var(--glow-op,0)] transition-opacity duration-300 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
