"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { Terminal, BrainCircuit, Layout, Settings } from "lucide-react";
import { useEffect, useState } from "react";

const skillCategories = [
  {
    title: "Languages",
    icon: Terminal,
    skills: ["C/C++", "Python", "JavaScript", "TypeScript"],
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "group-hover:border-blue-500/50",
  },
  {
    title: "AI / Machine Learning",
    icon: BrainCircuit,
    skills: [
      "NumPy", "Pandas", "Scikit-learn", "TensorFlow", "FastAPI", 
      "LangChain", "LangGraph", "LangSmith", "Qdrant", "RAG Pipelines", 
      "Sentence Transformers"
    ],
    color: "from-purple-500/20 to-violet-500/20",
    borderColor: "group-hover:border-purple-500/50",
  },
  {
    title: "Web Development",
    icon: Layout,
    skills: ["React", "Next.js", "Node.js", "Express.js", "REST APIs", "Tailwind CSS", "HTML/CSS"],
    color: "from-emerald-500/20 to-teal-500/20",
    borderColor: "group-hover:border-emerald-500/50",
  },
  {
    title: "Tools & Systems",
    icon: Settings,
    skills: ["Git & GitHub", "MongoDB", "PostgreSQL", "Supabase", "Linux", "Docker", "Redis", "VS Code"],
    color: "from-orange-500/20 to-amber-500/20",
    borderColor: "group-hover:border-orange-500/50",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number],
    },
  },
};

export default function Skills() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const updateIsMobile = () => setIsMobile(mediaQuery.matches);
    updateIsMobile();

    mediaQuery.addEventListener("change", updateIsMobile);
    return () => mediaQuery.removeEventListener("change", updateIsMobile);
  }, []);

  const headerViewportAmount = isMobile ? 0.05 : 0.1;
  const gridViewportAmount = isMobile ? 0.06 : 0.14;
  const staggerDelay = isMobile ? 0.07 : 0.15;
  const cardYOffset = isMobile ? 18 : 30;

  return (
    <SectionWrapper id="skills">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="space-y-4 text-center lg:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: headerViewportAmount }}
            className="text-white"
          >
            What I Work With
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: headerViewportAmount }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl text-muted-foreground text-lg"
          >
            Tools, languages, and frameworks I use to build intelligent systems.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: gridViewportAmount }}
          transition={{ staggerChildren: staggerDelay }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              initial={{ opacity: 0, y: cardYOffset }}
              className={`group relative glass-card p-6 md:p-8 transition-all duration-500 md:hover:-translate-y-2 ${category.borderColor}`}
            >
              {/* Animated Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[inherit]`} />
              
              <div className="relative z-10 space-y-4 md:space-y-6">
                <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
                  <div className="p-3 w-fit rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                    <category.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="whitespace-nowrap px-4 py-2 min-h-[44px] flex items-center justify-center rounded-full text-sm bg-white/5 border border-white/10 text-muted-foreground hover:text-white hover:border-accent/50 hover:bg-accent/5 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative Corner Glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
