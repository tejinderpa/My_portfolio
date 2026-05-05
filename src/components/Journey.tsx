"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { Terminal, Laptop, Code2, Trophy, Rocket, Database, Network } from "lucide-react";

export default function Journey() {
  const milestones = [
    {
      year: "The Spark",
      title: "A Laptop Changed Everything",
      description: "My father bought me a laptop so I could study well. That single decision flipped a switch in my life. I started with touch typing and never looked back.",
      icon: Laptop,
      color: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    },
    {
      year: "Year 1",
      title: "Ubuntu & DSA (NIT Jalandhar)",
      description: "Started my CS undergrad. A friend installed Ubuntu for me—for two years, the terminal was my entire world. Commands for everything. Built a rock-solid foundation while diving deep into Data Structures and Algorithms.",
      icon: Terminal,
      color: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    },
    {
      year: "Year 2",
      title: "Web Development",
      description: "Moved to the visual side of things. Learned HTML, CSS, JavaScript, and the DOM. Eventually leveled up to React and Next.js to build proper, full-stack applications.",
      icon: Code2,
      color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    },
    {
      year: "Year 3",
      title: "Data & Machine Learning",
      description: "Full focus shifted to ML, DL, and NLP. I scraped data, preprocessed datasets, and trained models tuning hyperparameters. Built SynthLab to actually make sense of everything I was learning.",
      icon: Database,
      color: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    },
    {
      year: "Hackathons",
      title: "Building in the Trenches",
      description: "Competed in Smart India Hackathon (twice!), GDG Hacks, and Smart Campus Hackathon. Along the way: learned Git/GitHub, did mock interviews, and learned how to communicate and actually build things in a team.",
      icon: Trophy,
      color: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    },
    {
      year: "Present",
      title: "Generative AI & Open Source",
      description: "Currently deep into Generative AI, Agentic AI, FastAPI, and heavy API integrations. Also actively exploring and contributing to the open-source ecosystem.",
      icon: Rocket,
      color: "bg-rose-500/20 text-rose-400 border-rose-500/30",
    },
  ];

  return (
    <SectionWrapper id="journey" className="py-24">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 mb-6">
            <Network className="w-6 h-6 text-indigo-400" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            My Journey
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            How I got here. Honest milestones, less corporate speak.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="glass-card p-6 md:p-8 border border-white/10 bg-black/40 backdrop-blur-md hover:scale-[1.01] transition-transform"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg border ${milestone.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold uppercase tracking-wider text-white/80">
                    {milestone.year}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {milestone.title}
                </h3>

                <p className="text-base text-zinc-300 leading-relaxed">
                  {milestone.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}