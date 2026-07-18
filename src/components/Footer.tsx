"use client";

import { personalInfo } from "@/data/portfolioData";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa6";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-white/5 bg-zinc-950/40 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left copyright info */}
        <div className="text-center sm:text-left">
          <p className="text-xs text-zinc-500 font-light tracking-widest uppercase">
            © {currentYear} All Rights Reserved
          </p>
          <p className="text-xs text-zinc-400 font-display font-medium mt-1">
            Designed & Developed by <span className="text-[#06B6D4]">{personalInfo.name}</span>
          </p>
        </div>

        {/* Center Back to Top link */}
        <div>
          <a
            href="#home"
            onClick={handleScrollToTop}
            className="text-[10px] font-mono tracking-widest text-zinc-500 hover:text-white uppercase transition-colors cursor-none"
          >
            Back to Top // ↑
          </a>
        </div>

        {/* Right social connectors */}
        <div className="flex gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-white transition-colors cursor-none"
            aria-label="GitHub Link"
          >
            <FaGithub className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-[#06B6D4] transition-colors cursor-none"
            aria-label="LinkedIn Link"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-pink-500 transition-colors cursor-none"
            aria-label="Instagram Link"
          >
            <FaInstagram className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-zinc-500 hover:text-[#8B5CF6] transition-colors cursor-none"
            aria-label="Email Link"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

      </div>
    </footer>
  );
}
