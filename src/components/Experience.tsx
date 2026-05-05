"use client";

import { motion } from "framer-motion";
import { Briefcase, Users, Heart, Calendar } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

type EntryType = "Internship" | "POR" | "Social";

interface TimelineEntry {
  title: string;
  org: string;
  duration: string;
  description: string[];
  type: EntryType;
}

const typeConfig: Record<
  EntryType,
  { color: string; border: string; glow: string; bg: string; icon: React.ComponentType<{ className?: string }> }
> = {
  Internship: {
    color: "text-blue-400",
    border: "border-l-blue-500",
    glow: "rgba(59,130,246,0.35)",
    bg: "bg-blue-500/10",
    icon: Briefcase,
  },
  POR: {
    color: "text-violet-400",
    border: "border-l-violet-500",
    glow: "rgba(139,92,246,0.35)",
    bg: "bg-violet-500/10",
    icon: Users,
  },
  Social: {
    color: "text-emerald-400",
    border: "border-l-emerald-500",
    glow: "rgba(16,185,129,0.35)",
    bg: "bg-emerald-500/10",
    icon: Heart,
  },
};

const entries: TimelineEntry[] = [
  {
    title: "Internship Representative (IR)",
    org: "Training & Placement Office, NIT Jalandhar",
    duration: "May 2025 – Present",
    type: "POR",
    description: [
      "Managing communication between students and the TPO.",
      "Coordinating with companies for campus recruitment drives.",
      "Streamlining student data and placement workflows.",
    ],
  },
  {
    title: "Student Coordinator",
    org: "BIS Chapter, NIT Jalandhar",
    duration: "Nov 2024 – Present",
    type: "POR",
    description: [
      "Leading a team of 100+ students across CS/DS departments.",
      "Organizing technical and standardization-focused initiatives.",
      "Managing events, coordination, and team operations.",
    ],
  },
  {
    title: "Machine Learning Intern",
    org: "SkillCraft Technology",
    duration: "2024",
    type: "Internship",
    description: [
      "Worked on real-world ML and data analysis tasks.",
      "Built data visualizations using Power BI and Tableau.",
      "Trained ML models on NVIDIA H100 GPU cluster infrastructure.",
      "Focused on model efficiency and practical deployment.",
    ],
  },
  {
    title: "Member",
    org: "Prayaas (Student Social Initiative), NIT Jalandhar",
    duration: "Aug 2024 – Jun 2025",
    type: "Social",
    description: [
      "Contributed to community service and educational outreach.",
      "Helped teach and mentor students from rural and village backgrounds.",
    ],
  },
];

function TimelineCard({ entry, index }: { entry: TimelineEntry; index: number }) {
  const cfg = typeConfig[entry.type];
  const Icon = cfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative"
    >
      <div
        className={`glass-card p-6 md:p-8 border-l-4 ${cfg.border} hover:scale-[1.01] transition-all duration-300 group`}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLElement).style.boxShadow = `0 0 32px ${cfg.glow}`)
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLElement).style.boxShadow = "")
        }
      >
        <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
          {/* Left: titles + badge */}
          <div className="md:w-72 shrink-0 space-y-2">
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${cfg.bg} ${cfg.color} border border-white/10`}>
                <Icon className="w-3 h-3" />
                {entry.type === "POR" ? "Position of Responsibility" : entry.type}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white leading-tight">{entry.title}</h3>
            <p className={`text-sm font-medium ${cfg.color}`}>{entry.org}</p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              {entry.duration}
            </div>
          </div>

          <p className="flex-1 text-sm text-muted-foreground leading-relaxed md:pt-1">
            {entry.description.join(" ")}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="max-w-5xl mx-auto w-full space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-3"
        >
          <span className="text-accent text-xs uppercase tracking-[0.3em] font-semibold">Career Path</span>
          <h2 className="text-white">Experience &amp; Roles</h2>
          <p className="max-w-xl">
            From campus leadership to industry internships — building skills and impact at every step.
          </p>
        </motion.div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4">
          {(["Internship", "POR", "Social"] as EntryType[]).map((type) => {
            const cfg = typeConfig[type];
            const Icon = cfg.icon;
            return (
              <span key={type} className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.color} border border-white/10`}>
                <Icon className="w-3 h-3" />
                {type === "POR" ? "Position of Responsibility" : type}
              </span>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="grid gap-6">
          {entries.map((entry, i) => (
            <TimelineCard key={i} entry={entry} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
