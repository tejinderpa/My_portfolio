"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { GitFork, ExternalLink, Trophy, Award, BookOpen, Zap } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const stats: StatItem[] = [
  { value: 500, suffix: "+", label: "LeetCode Problems Solved", icon: Zap, color: "text-yellow-400" },
  { value: 6, suffix: "", label: "Projects Built", icon: BookOpen, color: "text-blue-400" },
  { value: 2, suffix: "x", label: "Smart India Hackathon Participant", icon: Trophy, color: "text-violet-400" },
  { value: 100, suffix: "+", label: "Students Led (BIS Chapter)", icon: Award, color: "text-emerald-400" },
];

function StatCard({ stat, visible }: { stat: StatItem; visible: boolean }) {
  const count = useCountUp(stat.value, 1800, visible);
  const Icon = stat.icon;
  return (
    <div className="glass-card p-6 text-center space-y-3 hover:scale-[1.04] transition-all duration-300">
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 ${stat.color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div className="text-4xl font-black tracking-tight text-white">
        {count}{stat.suffix}
      </div>
      <p className="text-xs text-muted-foreground leading-tight font-medium">{stat.label}</p>
    </div>
  );
}

type BadgeType = "National Level" | "Hackathon" | "Academic Project" | "Certified";

interface HackCard {
  title: string;
  subtitle: string;
  description: string;
  github?: string;
  link?: string;
  badge: BadgeType;
  gradient: string;
  glow: string;
}

const badgeStyles: Record<BadgeType, string> = {
  "National Level": "bg-yellow-500/15 border-yellow-500/30 text-yellow-300",
  Hackathon: "bg-blue-500/15 border-blue-500/30 text-blue-300",
  "Academic Project": "bg-violet-500/15 border-violet-500/30 text-violet-300",
  Certified: "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
};

const hackathons: HackCard[] = [
  {
    title: "Smart India Hackathon",
    subtitle: "TrainAndPlace",
    description: "A centralized national placement portal with role-based access for Students, TPOs, Companies, and Alumni. Features student data management, company-side filtering, and alumni referral integration.",
    github: "https://github.com/tejinderpa/TrainAndPlace",
    badge: "National Level",
    gradient: "from-yellow-500/20 to-orange-600/10",
    glow: "rgba(234,179,8,0.25)",
  },
  {
    title: "Smart India Hackathon",
    subtitle: "Smart Threat Monitor",
    description: "A cybersecurity intelligence platform with FastAPI + LangChain backend. Automated threat classification pipeline achieving ~60% reduction in manual review time. Features audio transcription (Whisper), vocal stress detection, semantic risk tagging, and AES-encrypted storage.",
    badge: "National Level",
    gradient: "from-red-500/20 to-rose-600/10",
    glow: "rgba(239,68,68,0.25)",
  },
  {
    title: "GDG Hacks, Chitkara University",
    subtitle: "TaxPlanner",
    description: "Financial optimization tool helping middle-class users save taxes and plan investments. Focused on intelligent suggestions and practical decision-making UX.",
    badge: "Hackathon",
    gradient: "from-blue-500/20 to-indigo-600/10",
    glow: "rgba(99,102,241,0.25)",
  },
  {
    title: "Minor Project",
    subtitle: "Real-Time Anomaly Detection System",
    description: "End-to-end video intelligence pipeline: frame extraction (30 FPS) → I3D 3D CNN spatial features (1024-d vectors) → temporal modeling → anomaly detection → real-time alerts.",
    github: "https://github.com/tejinderpa/Mini-Project",
    badge: "Academic Project",
    gradient: "from-violet-500/20 to-purple-600/10",
    glow: "rgba(139,92,246,0.25)",
  },
  {
    title: "Certification",
    subtitle: "Machine Learning & Data Science — Udemy",
    description: "Comprehensive ML & Data Science certification covering supervised/unsupervised learning, deep learning, NLP, and data visualization with Python.",
    link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-c9caf5f7-256f-40d4-b898-ee9a63701066.pdf",
    badge: "Certified",
    gradient: "from-emerald-500/20 to-teal-600/10",
    glow: "rgba(16,185,129,0.25)",
  },
];

function HackathonCard({ card, index }: { card: HackCard; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="relative glass-card overflow-hidden hover:scale-[1.02] transition-all duration-300 flex flex-col"
      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.boxShadow = `0 0 36px ${card.glow}`)}
      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.boxShadow = "")}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} pointer-events-none`} />
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: card.glow.replace("0.25", "0.9") }}
      />
      <div className="relative z-10 p-6 flex flex-col h-full gap-4">
        <div className="flex justify-end">
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${badgeStyles[card.badge]}`}>
            {card.badge}
          </span>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">{card.title}</p>
          <h3 className="text-lg font-bold text-white leading-snug">{card.subtitle}</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">{card.description}</p>
        <div className="flex gap-3 mt-auto pt-2">
          {card.github && (
            <a href={card.github} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-muted-foreground hover:text-white hover:border-white/25 transition-all">
              <GitFork className="w-3.5 h-3.5" /> GitHub
            </a>
          )}
          {card.link && (
            <a href={card.link} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-muted-foreground hover:text-white hover:border-white/25 transition-all">
              <ExternalLink className="w-3.5 h-3.5" /> View Certificate
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsVisible(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionWrapper id="achievements">
      <div className="max-w-7xl mx-auto w-full space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-3"
        >
          <span className="text-accent text-xs uppercase tracking-[0.3em] font-semibold">Impact</span>
          <h2 className="text-white">Hackathons &amp; Highlights</h2>
          <p className="max-w-xl">Building at national hackathons, competing on coding platforms, and leading campus initiatives.</p>
        </motion.div>

        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}>
              <StatCard stat={stat} visible={statsVisible} />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {hackathons.map((card, i) => (
            <HackathonCard key={i} card={card} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
