"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageCircle, Send, Check } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolioData";

const controlBase =
  "w-full px-4 rounded-xl border border-white/10 bg-zinc-950/50 text-white font-sans text-sm placeholder:text-zinc-600 focus:border-[#4F46E5]/40 focus:ring-1 focus:ring-[#4F46E5]/40 focus:outline-none transition-colors duration-300 disabled:opacity-50 cursor-none";

const fieldClass = `${controlBase} h-11`;

const labelClass =
  "block text-[10px] font-mono tracking-widest text-zinc-400 uppercase mb-2 leading-none";

const channels = [
  {
    href: `mailto:${personalInfo.email}`,
    label: "Email Me",
    detail: personalInfo.email,
    icon: Mail,
    hoverBorder: "hover:border-[#4F46E5]/30 hover:bg-[#4F46E5]/5",
    iconHover: "group-hover:bg-[#4F46E5]/10 group-hover:border-[#4F46E5]/20",
    iconColor: "text-[#4F46E5]",
    external: false,
  },
  {
    href: personalInfo.whatsapp,
    label: "WhatsApp Chat",
    detail: "Send Instant Message",
    icon: MessageCircle,
    hoverBorder: "hover:border-emerald-500/30 hover:bg-emerald-500/5",
    iconHover: "group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20",
    iconColor: "text-emerald-400",
    external: true,
  },
  {
    href: personalInfo.linkedin,
    label: "Professional LinkedIn",
    detail: "Connect / Messaging",
    icon: FaLinkedin,
    hoverBorder: "hover:border-[#06B6D4]/30 hover:bg-[#06B6D4]/5",
    iconHover: "group-hover:bg-[#06B6D4]/10 group-hover:border-[#06B6D4]/20",
    iconColor: "text-[#06B6D4]",
    external: true,
  },
  {
    href: personalInfo.github,
    label: "Open Source Work",
    detail: "github.com/javed-saifi",
    icon: FaGithub,
    hoverBorder: "hover:border-[#8B5CF6]/30 hover:bg-[#8B5CF6]/5",
    iconHover: "group-hover:bg-[#8B5CF6]/10 group-hover:border-[#8B5CF6]/20",
    iconColor: "text-[#8B5CF6]",
    external: true,
  },
  {
    href: personalInfo.instagram,
    label: "Instagram Feed",
    detail: "@javed.saifi007",
    icon: FaInstagram,
    hoverBorder: "hover:border-pink-500/30 hover:bg-pink-500/5",
    iconHover: "group-hover:bg-pink-500/10 group-hover:border-pink-500/20",
    iconColor: "text-pink-400",
    external: true,
  },
] as const;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${personalInfo.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            _replyto: formData.email,
            _subject: formData.subject || "Portfolio Contact — Shopify Inquiry",
            message: formData.message,
            _template: "table",
            _captcha: false,
          }),
        }
      );

      const result = await response.json().catch(() => null);

      if (response.ok && result?.success !== false && result?.success !== "false") {
        setIsSent(true);
        setShowSuccessToast(true);
        setFormData({ name: "", email: "", subject: "", message: "" });

        setTimeout(() => {
          setIsSent(false);
          setShowSuccessToast(false);
        }, 5000);
      } else {
        alert(
          `Form submission unsuccessful. Please email ${personalInfo.email} directly.`
        );
      }
    } catch (err) {
      console.error(err);
      alert(
        `Error connecting to form server. Please email ${personalInfo.email} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section
      id="contact"
      className="relative py-24 overflow-hidden max-w-7xl mx-auto px-6 md:px-12"
    >
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#8B5CF6]/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="flex flex-col items-start mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-4"
        >
          <span className="w-8 h-[1px] bg-primary" />
          <span className="text-xs uppercase tracking-widest text-primary font-medium font-display">
            Inquiries
          </span>
        </motion.div>

        <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mb-2">
          Let&apos;s Build Something Amazing
        </h2>
        <p className="text-zinc-500 font-light text-sm max-w-md">
          Interested in converting storefront leaks, adding features, or auditing
          screen performance? Shoot a line.
        </p>
      </div>

      {/* Stretch both columns to the same height */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 lg:items-stretch">
        {/* Left: contact channels — evenly fill column height */}
        <div className="lg:col-span-5 flex flex-col gap-3 h-full">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <a
                key={channel.label}
                href={channel.href}
                {...(channel.external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
                className={`group flex-1 min-h-[72px] px-4 py-3.5 rounded-2xl border border-white/5 bg-white/[0.01] ${channel.hoverBorder} transition-all duration-300 flex items-center gap-4 cursor-none`}
              >
                <div
                  className={`shrink-0 w-11 h-11 rounded-xl border border-white/5 bg-white/[0.02] ${channel.iconHover} transition-colors flex items-center justify-center`}
                >
                  <Icon
                    className={`w-5 h-5 ${channel.iconColor} group-hover:scale-110 transition-transform`}
                  />
                </div>
                <div className="min-w-0 flex flex-col justify-center gap-1">
                  <h3 className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold leading-none">
                    {channel.label}
                  </h3>
                  <p className="text-sm font-display text-white font-medium truncate leading-snug">
                    {channel.detail}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Right: form — same height as left column */}
        <div className="lg:col-span-7 w-full h-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-full p-6 sm:p-8 rounded-[2rem] glass border border-white/10 overflow-hidden backdrop-blur-md flex flex-col"
          >
            <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#8B5CF6]/40 to-transparent" />

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 h-full"
            >
              {/* Name + Email — shared baseline via identical field wrappers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="name" className={labelClass}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    disabled={isSubmitting || isSent}
                    className={fieldClass}
                  />
                </div>

                <div className="flex flex-col">
                  <label htmlFor="email" className={labelClass}>
                    Your Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    disabled={isSubmitting || isSent}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <label htmlFor="subject" className={labelClass}>
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Shopify Theme Audit / Redev"
                  disabled={isSubmitting || isSent}
                  className={fieldClass}
                />
              </div>

              <div className="flex flex-col flex-1 min-h-0">
                <label htmlFor="message" className={labelClass}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Explain your ecommerce requirement here..."
                  disabled={isSubmitting || isSent}
                  className={`${controlBase} flex-1 min-h-[140px] py-3 resize-none leading-relaxed`}
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-1 mt-auto">
                <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                  * Required fields
                </span>

                <button
                  type="submit"
                  disabled={isSubmitting || isSent}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-white font-display text-xs tracking-widest uppercase font-bold hover:shadow-[0_0_25px_rgba(79,70,229,0.3)] transition-all duration-300 flex items-center justify-center gap-2 group cursor-none active:scale-95 disabled:bg-zinc-800 disabled:from-zinc-900 disabled:to-zinc-900 disabled:shadow-none min-w-[150px] shrink-0"
                >
                  <AnimatePresence mode="wait">
                    {isSent ? (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-1.5"
                      >
                        Sent <Check className="w-4 h-4 text-emerald-400" />
                      </motion.span>
                    ) : isSubmitting ? (
                      <motion.span
                        key="submitting"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        Sending{" "}
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        Send Message{" "}
                        <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-8 right-8 z-[9999] p-4 rounded-2xl glass border border-emerald-500/20 bg-zinc-950/90 backdrop-blur-md shadow-[0_0_50px_rgba(16,185,129,0.15)] flex items-center gap-3 cursor-none"
          >
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
              <Check className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-xs font-display font-bold text-white uppercase tracking-wider">
                Message Received
              </h4>
              <p className="text-[10px] text-zinc-400 font-light mt-0.5 max-w-[200px] leading-relaxed">
                Form submitted successfully. Javed will connect with you via
                email shortly!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
