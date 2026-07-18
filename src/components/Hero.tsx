"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolioData";
import Image from "next/image";

const titles = [
  "Shopify Frontend Developer",
  "Custom Liquid Theme Architect",
  "ADA Accessibility Specialist",
  "Core Web Vitals Optimizer",
];

export default function Hero() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Typing effect logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = titles[currentTitleIndex];
    const typingSpeed = isDeleting ? 30 : 75;

    const handleType = () => {
      if (!isDeleting) {
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
        if (displayedText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2500);
          return;
        }
      } else {
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
        if (displayedText === "") {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
          return;
        }
      }
      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTitleIndex]);

  // 3D Tilt Effect for Profile Card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Scale down angles for smooth tilting
    const rotateX = -y / 15;
    const rotateY = x / 15;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    // Update custom variables for card glow overlay tracking
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${mouseX}px`);
    card.style.setProperty("--mouse-y", `${mouseY}px`);
    card.style.setProperty("--glow-opacity", `1`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    card.style.setProperty("--glow-opacity", `0`);
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden max-w-7xl mx-auto px-6 md:px-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full z-10">

        {/* Left Typography Block */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.03] text-xs font-mono tracking-widest text-[#06B6D4] mb-6 uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for Custom Shopify Theme Development & Audit
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg sm:text-xl font-display font-medium text-zinc-400 mb-2"
          >
            Hi, I'm
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl sm:text-7xl font-display font-bold tracking-tight text-white mb-4"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-10 sm:h-12 flex items-center mb-6"
          >
            <span className="text-xl sm:text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
              {displayedText}
            </span>
            <span className="inline-block w-[3px] h-6 sm:h-8 ml-1 bg-secondary animate-pulse" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed max-w-xl mb-4"
          >
            {personalInfo.subTitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed max-w-xl mb-10"
          >
            {personalInfo.description}
          </motion.p>

          {/* Actions CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4 items-center mb-10 w-full"
          >
            <button
              onClick={() => handleScrollToSection("projects")}
              className="px-6 py-3.5 rounded-full bg-gradient-to-r from-primary to-accent text-white font-display text-xs tracking-widest uppercase font-bold hover:shadow-[0_0_30px_rgba(79,70,229,0.4)] transition-all duration-300 flex items-center gap-2 group cursor-none active:scale-95"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleScrollToSection("contact")}
              className="px-6 py-3.5 rounded-full border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.06] text-white font-display text-xs tracking-widest uppercase font-bold transition-all duration-300 cursor-none active:scale-95"
            >
              Contact Me
            </button>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.06] text-zinc-400 hover:text-white font-display text-xs tracking-widest uppercase font-bold transition-all duration-300 flex items-center gap-2 cursor-none active:scale-95"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex items-center gap-5"
          >
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">Follow/Connect:</span>
            <div className="flex gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 border border-white/5 hover:border-white/15 bg-white/[0.02] hover:bg-[#4F46E5] text-zinc-400 hover:text-white rounded-full transition-all duration-300 cursor-none"
                aria-label="GitHub Profile"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 border border-white/5 hover:border-white/15 bg-white/[0.02] hover:bg-[#06B6D4] text-zinc-400 hover:text-white rounded-full transition-all duration-300 cursor-none"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-2 border border-white/5 hover:border-white/15 bg-white/[0.02] hover:bg-pink-600 text-zinc-400 hover:text-white rounded-full transition-all duration-300 cursor-none"
                aria-label="Instagram Profile"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2 border border-white/5 hover:border-white/15 bg-white/[0.02] hover:bg-[#8B5CF6] text-zinc-400 hover:text-white rounded-full transition-all duration-300 cursor-none"
                aria-label="Email Address"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right 3D tilt Glass Card profile image */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="relative w-[320px] h-[320px] sm:w-[400px] sm:h-[400px]"
          >
            {/* Ambient Backlight Glow */}
            <div className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-primary via-accent to-secondary blur-2xl opacity-40 animate-pulse-slow -z-10" />

            {/* Profile Tilting Card */}
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-full h-full rounded-[2.5rem] p-4 glass card-glow overflow-hidden shadow-2xl flex items-center justify-center transition-all duration-100 ease-out cursor-none"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Internal Glass border reflections */}
              <div className="absolute inset-0.5 rounded-[2.3rem] border border-white/10 pointer-events-none" />

              <div
                className="relative w-full h-full rounded-[2rem] overflow-hidden"
                style={{ transform: "translateZ(30px)" }}
              >
                <Image
                  src="/profile.png"
                  alt="Javed Saifi Professional Headshot"
                  fill
                  priority
                  sizes="(max-width: 768px) 320px, 400px"
                  className="object-cover transition-transform duration-500 scale-105 hover:scale-100"
                />
              </div>

              {/* Float code tag HUD overlays */}
              <div
                className="absolute bottom-6 left-6 px-4 py-1.5 rounded-full bg-zinc-950/80 border border-white/10 backdrop-blur-md text-[10px] font-mono tracking-widest text-[#06B6D4] uppercase"
                style={{ transform: "translateZ(50px)" }}
              >
                &lt;Liquid.dev /&gt;
              </div>

              <div
                className="absolute top-6 right-6 px-4 py-1.5 rounded-full bg-zinc-950/80 border border-white/10 backdrop-blur-md text-[10px] font-mono tracking-widest text-[#8B5CF6] uppercase"
                style={{ transform: "translateZ(50px)" }}
              >
                Core Web Vitals: 100
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
