"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { Heart, Sprout, Zap } from "lucide-react";

export default function WhatDrivesMe() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] },
    },
  };

  return (
    <SectionWrapper id="drives" fullHeight={false} className="py-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4 mb-12"
        >
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-rose-500" />
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              What Drives Me
            </h2>
          </div>
          <p className="text-xl text-rose-500/80 font-medium">The real reason I build things.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="space-y-8 text-lg text-muted-foreground leading-relaxed"
        >
          <motion.p variants={itemVariants} className="text-zinc-300">
            I come from a farming background in a village. Growing up, I&apos;ve seen my family and neighbors stuck in the exact same wheat-paddy cycle year after year. There was no real awareness about alternative crops, absolutely no financial planning, and barely any system to figure out where their money actually went.
          </motion.p>

          <motion.div variants={itemVariants} className="glass-card p-6 md:p-8 border-l-4 border-l-emerald-500/50 bg-emerald-500/5 relative overflow-hidden group">
            <Sprout className="absolute -right-4 -bottom-4 w-32 h-32 text-emerald-500/10 group-hover:scale-110 transition-transform duration-700" />
            <p className="relative z-10 text-emerald-100/90 font-medium">
              I want to use AI to change that. I want to build systems that help farmers detect crop diseases early, explore alternatives like dragon fruit, manage their savings, and build reliable side income. That is the core of why I sit down to code every day.
            </p>
          </motion.div>

          <motion.p variants={itemVariants}>
            This threads through everything else I do. VakeelLink (democratizing legal access), CivicPulse (empowering citizens to report issues), and ShareNest (connecting communities for resources) aren&apos;t just portfolio fillers. I build for the people who are systematically excluded from the technology that should be serving them.
          </motion.p>

          <motion.div variants={itemVariants} className="pt-6 border-t border-white/5 space-y-4">
            <h3 className="text-white text-xl font-semibold flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" /> Beyond the Screen
            </h3>
            <p className="text-base text-zinc-400">
              When I&apos;m not diving into Agentic Coding, prompt engineering, or testing the limits of LLMs, I&apos;m usually solving problems, singing, picking up my guitar, or catching up on an English web series. I care deeply about building genuine connections, improving team culture, and simply using time intentionally. I try never to waste it.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}