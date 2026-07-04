"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { BrainCircuit, Trophy, Code2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function About() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const updateIsMobile = () => setIsMobile(mediaQuery.matches);
    updateIsMobile();

    mediaQuery.addEventListener("change", updateIsMobile);
    return () => mediaQuery.removeEventListener("change", updateIsMobile);
  }, []);

  const sectionViewportAmount = isMobile ? 0.05 : 0.12;
  const itemViewportAmount = isMobile ? 0.04 : 0.1;
  const itemYOffset = isMobile ? 12 : 20;
  const itemDuration = isMobile ? 0.45 : 0.8;

  const stats = [
    { label: "Projects Built", value: "5+", icon: BrainCircuit, color: "text-blue-400" },
    { label: "LeetCode Solved", value: "500+", icon: Code2, color: "text-violet-400" },
    { label: "SIH Participant", value: "2x", icon: Trophy, color: "text-amber-400" },
  ];

  return (
    <SectionWrapper id="about">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Left Side: Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: sectionViewportAmount }}
          transition={{ duration: itemDuration, ease: "easeOut" }}
          className="flex-1 space-y-8 relative z-10"
        >
          {/* Subtle background glow */}
          <div className="absolute top-1/4 -left-12 w-64 h-64 bg-accent/20 blur-[48px] md:blur-[100px] rounded-full pointer-events-none -z-10" />

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium shadow-[0_0_15px_rgba(99,102,241,0.15)]">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Get to know me
            </div>
            <h2 className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/40 tracking-tight">
              About Me
            </h2>
          </div>

          <div className="space-y-6 relative">
            {/* Decorative line */}
            <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-accent/50 via-accent/10 to-transparent rounded-full hidden md:block" />
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed md:pl-6">
              I&apos;m <span className="text-white font-medium">Tejinderpal Singh</span>, a CS undergraduate at <span className="text-white/90 font-medium">NIT Jalandhar</span> with a deep interest in AI systems and full-stack engineering. I don&apos;t just study machine learning &mdash; I build with it.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed md:pl-6">
              From RAG pipelines and vector databases to civic tech and legal AI, my projects tackle real-world problems at the intersection of intelligence and usability. Currently exploring deep learning and multimodal systems.
            </p>
          </div>
        </motion.div>

        {/* Right Side: Stats Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: sectionViewportAmount }}
          transition={{ duration: itemDuration, ease: "easeOut", delay: 0.1 }}
          className="flex-1 w-full max-w-md lg:max-w-none"
        >
          <div className="glass-card p-8 md:p-10 relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/20 blur-[36px] md:blur-[80px] rounded-full group-hover:bg-accent/30 transition-colors" />
            
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-accent" />
              Quick Stats
            </h3>

            <div className="space-y-8">
              {stats.map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: itemYOffset }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: itemViewportAmount }}
                  transition={{ delay: 0.15 + index * 0.06, duration: isMobile ? 0.35 : 0.5 }}
                  className="flex items-center justify-between group/item"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover/item:border-accent/50 transition-colors">
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <span className="text-muted-foreground font-medium">{stat.label}</span>
                  </div>
                  <span className="text-3xl font-bold text-white tracking-tight">{stat.value}</span>
                </motion.div>
              ))}
            </div>

            {/* Decorative element */}
            <div className="mt-10 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground/50">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Open for Collaboration
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
