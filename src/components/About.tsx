"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import { Terminal, Shield, Zap, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 overflow-hidden max-w-7xl mx-auto px-6 md:px-12"
    >
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-accent/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Side: Editorial Content */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-4"
          >
            <span className="w-8 h-[1px] bg-[#06B6D4]" />
            <span className="text-xs uppercase tracking-widest text-[#06B6D4] font-medium font-display">
              Creative Engineering
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mb-8"
          >
            About Me
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-zinc-300 font-light leading-relaxed"
          >
            <p className="text-lg text-white font-normal">
              I'm a Shopify Frontend Developer passionate about creating fast, accessible, and conversion-focused ecommerce experiences.
            </p>
            <p>
              Currently working at <strong className="text-[#06B6D4] font-medium">Mobikasa Pvt Ltd</strong>, where I build custom Shopify features, optimize storefront performance, improve accessibility, and create scalable theme components.
            </p>
            <p>
              I enjoy solving complex frontend challenges using JavaScript, Liquid, and modern web technologies while keeping UX and performance as top priorities. Off hours, I audit and fix accessibility issues to make sure every store works flawlessly for everyone.
            </p>
          </motion.div>

          {/* Quick value badges */}
          <div className="mt-8 grid grid-cols-2 gap-4 w-full">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="p-4 rounded-xl border border-white/5 bg-white/[0.01] flex items-start gap-3"
            >
              <Zap className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
              <div>
                <h5 className="text-xs font-semibold text-white tracking-widest uppercase mb-1">Performance</h5>
                <p className="text-[11px] text-zinc-500 font-light">LCP & CLS optimizations that reduce page load times.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="p-4 rounded-xl border border-white/5 bg-white/[0.01] flex items-start gap-3"
            >
              <Shield className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <h5 className="text-xs font-semibold text-white tracking-widest uppercase mb-1">Accessibility</h5>
                <p className="text-[11px] text-zinc-500 font-light">WCAG compliant code structure for screen-readers.</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Mock IDE Window */}
        <div className="lg:col-span-6 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full rounded-2xl border border-white/10 bg-zinc-950/80 shadow-2xl relative overflow-hidden backdrop-blur-md"
          >
            {/* Header controls bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-zinc-950">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
                <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                <span className="w-3 h-3 rounded-full bg-[#10B981]" />
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 tracking-wider">
                <Terminal className="w-3.5 h-3.5" />
                shopify-cart-drawer.liquid
              </div>
              <div className="w-12 h-2" /> {/* spacer */}
            </div>

            {/* Code Body rendering */}
            <div className="p-5 overflow-x-auto text-[11.5px] font-mono text-zinc-400 leading-relaxed max-h-[350px]">
              <span className="text-zinc-600 block">{"{% comment %}"}</span>
              <span className="text-zinc-500 block">  Custom AJAC Cart Drawer with Free-gift Thresholds</span>
              <span className="text-zinc-600 block">{"{% endcomment %}"}</span>
              
              <div className="mt-2">
                <span className="text-pink-500">{"<div"}</span> <span className="text-purple-400">class</span>=<span className="text-[#06B6D4]">"cart-drawer glass"</span> <span className="text-purple-400">role</span>=<span className="text-[#06B6D4]">"dialog"</span> <span className="text-purple-400">aria-modal</span>=<span className="text-[#06B6D4]">"true"</span><span className="text-pink-500">&gt;</span>
              </div>
              
              <div className="pl-4">
                <span className="text-zinc-500 block">{"{% comment %} Dynamic Free Shipping Bar {% endcomment %}"}</span>
                <span className="text-[#8B5CF6]">{"{% assign threshold = settings.free_shipping_limit | times: 100 %}"}</span>
                <span className="text-[#8B5CF6]">{"{% assign cart_total = cart.total_price %}"}</span>
                
                <div className="mt-2 text-zinc-300">
                  <span className="text-pink-500">{"<div"}</span> <span className="text-purple-400">class</span>=<span className="text-[#06B6D4]">"shipping-bar"</span><span className="text-pink-500">&gt;</span>
                  <div className="pl-4">
                    <span className="text-pink-500">{"{% if"}</span> <span className="text-zinc-100">cart_total &gt;= threshold</span> <span className="text-pink-500">{"%}"}</span>
                    <div className="pl-4 text-emerald-400">{"🎉 You qualify for Free Shipping!"}</div>
                    <span className="text-pink-500">{"{% else %}"}</span>
                    <div className="pl-4 text-amber-500">
                      {"Spend "}
                      <span className="text-zinc-200">{"{{ threshold | minus: cart_total | money }}"}</span>
                      {" more for Free Shipping"}
                    </div>
                    <span className="text-pink-500">{"{% endif %}"}</span>
                  </div>
                  <span className="text-pink-500">{"</div>"}</span>
                </div>
                
                <div className="mt-4">
                  <span className="text-zinc-500 block">{"{% comment %} AJAX Forms with Keyboard Navigation {% endcomment %}"}</span>
                  <span className="text-violet-500">{"{% for item in cart.items %}"}</span>
                  <div className="pl-4">
                    <span className="text-pink-500">{"<button"}</span> <span className="text-purple-400">aria-label</span>=<span className="text-[#06B6D4]">{"\"Remove {{ item.title }}\""}</span> <span className="text-purple-400">data-remove</span> <span className="text-purple-400">tabindex</span>=<span className="text-[#06B6D4]">"0"</span><span className="text-pink-500">&gt;</span>
                    <div className="pl-4 text-[#06B6D4]">{"&times; Remove"}</div>
                    <span className="text-pink-500">{"</button>"}</span>
                  </div>
                  <span className="text-violet-500">{"{% endfor %}"}</span>
                </div>
              </div>
              
              <div className="mt-3">
                <span className="text-pink-500">{"</div>"}</span>
              </div>
            </div>

            {/* Glowing blur details inside details mockup */}
            <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-secondary/20 rounded-full blur-2xl -z-10 pointer-events-none" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
