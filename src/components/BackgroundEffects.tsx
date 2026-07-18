"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface RedBlob {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  targetRadius: number;
}

export default function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Handle Resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Track Mouse
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Initialize Particles
    const particlesCount = Math.min(80, Math.floor((width * height) / 25000));
    const particles: Particle[] = [];
    const colors = ["#4F46E5", "#06B6D4", "#8B5CF6", "#A1A1AA"];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.3 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Initialize Floating Blur Blobs
    const blobs: RedBlob[] = [
      {
        x: width * 0.25,
        y: height * 0.3,
        vx: 0.2,
        vy: 0.15,
        radius: Math.min(width, height) * 0.25,
        targetRadius: Math.min(width, height) * 0.25,
        color: "rgba(79, 70, 229, 0.1)", // Indigo
      },
      {
        x: width * 0.75,
        y: height * 0.6,
        vx: -0.15,
        vy: 0.22,
        radius: Math.min(width, height) * 0.30,
        targetRadius: Math.min(width, height) * 0.30,
        color: "rgba(6, 182, 212, 0.08)", // Cyan
      },
      {
        x: width * 0.5,
        y: height * 0.8,
        vx: 0.1,
        vy: -0.18,
        radius: Math.min(width, height) * 0.20,
        targetRadius: Math.min(width, height) * 0.20,
        color: "rgba(139, 92, 246, 0.08)", // Violet
      },
    ];

    // Animation Loop
    const render = () => {
      // Clear with very subtle opacity to leave slight trails (optional, here we clear fully for dark styling)
      ctx.fillStyle = "#09090B";
      ctx.fillRect(0, 0, width, height);

      // Smoothly ease mouse coordinates
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Draw and Update Blur Blobs (Gradients)
      ctx.save();
      // We will draw blobs using composite source-over or screen
      blobs.forEach((blob) => {
        // Move blobs
        blob.x += blob.vx;
        blob.y += blob.vy;

        // Bounce blobs
        if (blob.x - blob.radius < 0 || blob.x + blob.radius > width) {
          blob.vx *= -1;
        }
        if (blob.y - blob.radius < 0 || blob.y + blob.radius > height) {
          blob.vy *= -1;
        }

        // Slowly morph size
        blob.radius = blob.targetRadius + Math.sin(Date.now() * 0.001 * Math.abs(blob.vx)) * 15;

        // Draw radial gradient for the blur blob
        const gradient = ctx.createRadialGradient(
          blob.x,
          blob.y,
          0,
          blob.x,
          blob.y,
          blob.radius
        );
        gradient.addColorStop(0, blob.color);
        gradient.addColorStop(1, "rgba(9, 9, 11, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // Draw Cursor Glow
      if (mouse.x > 0 && mouse.y > 0) {
        ctx.save();
        const cursorGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          450
        );
        cursorGlow.addColorStop(0, "rgba(79, 70, 229, 0.05)");
        cursorGlow.addColorStop(0.5, "rgba(139, 92, 246, 0.015)");
        cursorGlow.addColorStop(1, "rgba(9, 9, 11, 0)");

        ctx.fillStyle = cursorGlow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 450, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Update and Draw Particles
      particles.forEach((p) => {
        // Drift
        p.x += p.vx;
        p.y += p.vy;

        // Screen Loop
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Interactive mouse push
        if (mouse.x > 0 && mouse.y > 0) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const force = (180 - dist) / 180;
            p.x += (dx / dist) * force * 0.6;
            p.y += (dy / dist) * force * 0.6;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0; // Reset
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Cleanups
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen -z-50 pointer-events-none"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
