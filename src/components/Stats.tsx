"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/portfolioData";
import { motion, useInView } from "framer-motion";

interface CounterProps {
  value: number;
  suffix: string;
  duration?: number;
}

function Counter({ value, suffix, duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTimestamp: number | null = null;
    const end = value;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(progress >= 1 ? end : Math.floor(eased * end));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-sans tabular-nums tracking-tight">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-20 overflow-hidden max-w-7xl mx-auto px-6 md:px-12">
      <div className="absolute inset-0 bg-[#06B6D4]/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="glass rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent" />
        <div className="absolute bottom-0 right-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent" />

        {/*
          Explicit cell borders instead of divide-* so 2x2 and 4-col
          layouts stay evenly aligned (no staggered padding / partial lines).
        */}
        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => {
            const isOdd = idx % 2 === 1;
            const isBottomRow = idx >= 2;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={[
                  "flex flex-col items-center text-center lg:items-start lg:text-left",
                  "px-4 py-6 sm:px-6 sm:py-8",
                  // Mobile / tablet 2-col: right column border + bottom row top border
                  isOdd ? "border-l border-white/10" : "",
                  isBottomRow ? "border-t border-white/10" : "",
                  // Desktop 4-col: only vertical separators between columns
                  "lg:border-t-0 lg:py-0 lg:px-8",
                  idx > 0 ? "lg:border-l lg:border-white/10" : "lg:pl-0",
                  idx === stats.length - 1 ? "lg:pr-0" : "",
                ].join(" ")}
              >
                <h3 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </h3>
                <span className="text-xs sm:text-sm font-display tracking-widest text-[#06B6D4] uppercase font-bold mb-1">
                  {stat.label}
                </span>
                <p className="text-xs text-zinc-500 font-light max-w-[200px]">
                  {stat.sublabel}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 pt-8 border-t border-white/10 flex flex-col items-center text-center gap-4 md:flex-row md:items-center md:justify-between md:text-left"
        >
          <div className="max-w-2xl">
            <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider mb-1">
              ADA Accessibility Expert
            </h4>
            <p className="text-xs text-zinc-400 font-light">
              Building storefronts that yield 100/100 scores in Lighthouse audits, conforming entirely to WCAG standard guidelines.
            </p>
          </div>
          <div className="shrink-0 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-mono tracking-widest uppercase">
            WCAG Compliant
          </div>
        </motion.div>
      </div>
    </section>
  );
}
