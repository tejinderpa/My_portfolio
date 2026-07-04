"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Mail, Code, Download, ArrowRight } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

/* Brand icons not available in this lucide-react version */
function GithubSVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInSVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const tags = ["AI Enthusiast", "MERN Stack Developer", "Transforming Data into Apps"];

const socials = [
  { icon: GithubSVG, href: "https://github.com/tejinderpa", label: "GitHub" },
  { icon: LinkedInSVG, href: "https://linkedin.com/in/tejinderpalsingh5911", label: "LinkedIn" },
  { icon: Code, href: "https://leetcode.com/u/Tejinderpal/", label: "LeetCode" },
  { icon: Mail, href: "mailto:tejinderpalsingh941@gmail.com", label: "Email" },
];

export default function Hero() {
  const [particles, setParticles] = useState<{ duration: number; delay: number; top: string; left: string; radius: number }[]>([]);

  useEffect(() => {
    const newParticles = [...Array(15)].map(() => ({
      duration: 6 + Math.random() * 6,
      delay: Math.random() * 5,
      top: `${10 + Math.random() * 80}%`,
      left: `${10 + Math.random() * 80}%`,
      radius: Math.random() * 2 + 1.5,
    }));
    const timer = setTimeout(() => setParticles(newParticles), 0);
    return () => clearTimeout(timer);
  }, []);
  return (
    <SectionWrapper id="hero" className="relative overflow-hidden min-h-screen flex items-center justify-center pt-20">
      {/* Background: Moving Grid & Deep Dark Canvas Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-background/90 mix-blend-multiply">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl relative z-10 mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Content */}
          <div className="flex flex-col space-y-8 text-left">
            {/* Pill Badges */}
            <div className="flex flex-wrap gap-3">
              {tags.map((tag, index) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                  className="px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs md:text-sm font-medium backdrop-blur-md shadow-[0_0_15px_rgba(99,102,241,0.2)] ring-1 ring-accent/40"
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            {/* Name with staggered animation */}
            <div className="space-y-6">
              <h1 className="flex flex-wrap leading-tight">
                {"Tejinderpal Singh".split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      delay: 0.2 + i * 0.15,
                      duration: 0.8,
                      ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number],
                    }}
                    className="mr-3 md:mr-5 inline-block text-white"
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>
              
              {/* Profile Photo - Visible primarily on Mobile */}
              <div className="lg:hidden relative mx-auto w-[220px] h-[220px] mt-2 mb-4">
                 {/* Radial Glow Halo behind photo */}
                 <div className="absolute inset-[-10%] rounded-full bg-blue-500/20 blur-[24px] md:blur-[40px] -z-10" />
                 
                 <motion.div
                   initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                   animate={{ opacity: 1, scale: 1, rotate: 0 }}
                   transition={{ delay: 0.5, duration: 0.6 }}
                   className="w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(99,102,241,0.3)] relative bg-[#0a0a0a] backdrop-blur-[2px]"
                 >
                   <Image
                     src="/me.jpg"
                     alt="Tejinderpal Singh"
                     fill
                     className="object-cover"
                     priority
                   />
                 </motion.div>
              </div>

              {/* Bio with fade-in delay */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="max-w-xl text-lg md:text-xl text-muted-foreground/90 leading-relaxed font-light"
              >
                Computer Science undergraduate at <span className="text-white/80 font-medium">NIT Jalandhar</span>, focused on AI, machine learning, and modern web systems. I build projects that translate ideas into practical, scalable solutions.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex flex-col md:flex-row flex-wrap gap-4 md:gap-5 pt-2 w-full"
            >
              <a
                href="#projects"
                className="w-full md:w-auto min-h-[44px] justify-center group relative px-8 py-3.5 bg-accent text-white rounded-full font-semibold flex items-center gap-2 overflow-hidden transition-all md:hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(99,102,241,0.3)]"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10">View My Work</span>
                <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="https://drive.google.com/file/d/1gdmJdToppId5cZwd-Tjcn3SNXjojsLR9/view?usp=sharing"
                className="w-full md:w-auto min-h-[44px] justify-center px-8 py-3.5 bg-white/5 border border-white/10 text-white rounded-full font-semibold flex items-center gap-2 hover:bg-white/10 transition-all md:hover:scale-105 active:scale-95 backdrop-blur-md"
              >
                <Download className="w-4 h-4" />
                My Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="flex items-center gap-6 pt-4"
            >
              <div className="h-[1px] w-8 bg-white/20" />
              <div className="flex gap-6">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-all hover:scale-110 active:scale-90"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 md:w-6 md:h-6" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Side: Abstract Visual */}
          <div className="hidden lg:flex relative h-[350px] md:h-[500px] items-center justify-center lg:justify-end">
            {/* Animated Particles & Connecting Lines (z-index 1) */}
            <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden rounded-full">
              <svg className="absolute inset-0 w-[150%] h-[150%] -left-1/4 -top-1/4 opacity-40">
                <defs>
                  <radialGradient id="particle-glow">
                    <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {particles.map((p, i) => (
                  <g key={i}>
                    {/* Fake connecting lines to center or other points */}
                    {i % 2 === 0 && (
                      <motion.line
                        x1={p.left}
                        y1={p.top}
                        x2="50%"
                        y2="50%"
                        stroke="#60a5fa"
                        strokeWidth="0.5"
                        strokeOpacity="0.3"
                        initial={{ opacity: 0, pathLength: 0 }}
                        animate={{ opacity: [0.1, 0.4, 0.1], pathLength: 1 }}
                        transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut" }}
                      />
                    )}
                    <motion.circle
                      cx={p.left}
                      cy={p.top}
                      r={p.radius}
                      fill="url(#particle-glow)"
                      animate={{
                        cy: [p.top, `calc(${p.top} - 30px)`, p.top],
                        cx: [p.left, `calc(${p.left} + ${i % 2 === 0 ? 20 : -20}px)`, p.left],
                        opacity: [0.3, 1, 0.3],
                        scale: [1, 1.5, 1],
                      }}
                      transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: p.delay,
                        ease: "easeInOut",
                      }}
                      className="shadow-[0_0_10px_rgba(147,197,253,0.8)]"
                    />
                  </g>
                ))}
              </svg>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="relative w-full max-w-[450px] z-[2]"
            >
              {/* Glow Layers */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  rotate: [0, 90, 180, 270, 360],
                  borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "50% 50% 20% 80% / 25% 80% 20% 75%", "40% 60% 70% 30% / 40% 50% 60% 50%"],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-[400px] md:h-[400px] bg-gradient-to-tr from-blue-600/40 via-violet-600/40 to-cyan-400/40 blur-[48px] md:blur-[120px] opacity-60 z-0"
              />
              
              <motion.div
                animate={{
                  scale: [1.1, 0.9, 1.1],
                  rotate: [360, 270, 180, 90, 0],
                  borderRadius: ["50% 50% 20% 80% / 25% 80% 20% 75%", "40% 60% 70% 30% / 40% 50% 60% 50%", "50% 50% 20% 80% / 25% 80% 20% 75%"],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-[350px] md:h-[350px] bg-gradient-to-br from-indigo-500/30 via-purple-500/30 to-pink-500/30 blur-[36px] md:blur-[100px] opacity-50 z-0"
              />

              {/* Core Image Container */}
              <div className="relative z-10 w-64 h-64 md:w-80 md:h-80 mx-auto">
                 {/* Radial Glow Halo behind photo */}
                 <div className="absolute inset-[-20%] rounded-full bg-blue-500/20 blur-[24px] md:blur-[80px] -z-10" />

                 {/* Profile Photo as Clean Cutout/Framed Element */}
                 <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl backdrop-blur-sm group z-10 bg-[#0a0a0a]"
                 >
                    <Image
                      src="/me.jpg"
                      alt="Tejinderpal Singh"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      priority
                    />
                 </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>


    </SectionWrapper>
  );
}
