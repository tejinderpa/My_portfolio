"use client";

import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import React, { useState } from "react";
import emailjs from "@emailjs/browser";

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

const subjects = [
  "Select a topic...",
  "Project Collaboration",
  "Internship or Job Opportunity",
  "Open Source",
  "Freelance Work",
  "Just Saying Hi",
  "Other"
];

const emailjsPublicKey = "VR7AJGbI0Tmbn1u-e";
const emailjsServiceId = "service_oqzkm6e";
const emailjsTemplateId = "template_x5p6her";

emailjs.init({ publicKey: emailjsPublicKey });

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Select a topic...",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || formData.subject === "Select a topic..." || !formData.message) {
      alert("Please fill out all fields correctly before submitting.");
      return;
    }
    
    setStatus("loading");

    try {
      await emailjs.send(
        emailjsServiceId,
        emailjsTemplateId,
        {
          name: formData.name,
          email: formData.email,
          title: formData.subject,
          reply_to: formData.email,
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        {
          publicKey: emailjsPublicKey,
        }
      );

      setStatus("success");
      setFormData({ name: "", email: "", subject: "Select a topic...", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      console.error("Failed to send message:", errorMessage, error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <SectionWrapper id="contact" className="relative overflow-hidden w-full max-w-4xl mx-auto py-24">
      <div className="relative z-10 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-semibold text-muted-foreground/60 block mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Let&apos;s talk about something interesting
          </h2>
          <p className="text-base md:text-lg text-muted-foreground/70 max-w-2xl leading-relaxed">
            Whether it&apos;s a project idea, collaboration, internship, or just a good conversation &mdash; drop a message and I&apos;ll get back to you.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-white/70">
                Your name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Alex Chen"
                value={formData.name}
                onChange={handleChange}
                disabled={status === "loading"}
                className="w-full bg-[#27272a]/50 border border-white/5 rounded-xl px-4 py-3.5 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-white/70">
                Email address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="alex@example.com"
                value={formData.email}
                onChange={handleChange}
                disabled={status === "loading"}
                className="w-full bg-[#27272a]/50 border border-white/5 rounded-xl px-4 py-3.5 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className="text-sm font-medium text-white/70">
              Subject
            </label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              disabled={status === "loading"}
              className="w-full bg-[#27272a]/50 border border-white/5 rounded-xl px-4 py-3.5 text-white/80 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all appearance-none cursor-pointer"
              required
            >
              {subjects.map((sub, idx) => (
                <option key={idx} value={sub} disabled={sub === "Select a topic..."} className="bg-[#18181b] text-white">
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2 relative">
            <label htmlFor="message" className="text-sm font-medium text-white/70">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell me what's on your mind..."
              value={formData.message}
              onChange={handleChange}
              disabled={status === "loading"}
              maxLength={1000}
              rows={6}
              className="w-full bg-[#27272a]/50 border border-white/5 rounded-xl px-4 py-3.5 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all resize-y min-h-[150px]"
              required
            />
            <div className="absolute bottom-3 right-4 text-xs font-mono text-muted-foreground/50">
              {formData.message.length} / 1000
            </div>
          </div>

          {status === "success" && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
              <p className="text-sm font-medium">Message sent successfully! I&apos;ll get back to you soon.</p>
            </motion.div>
          )}

          {status === "error" && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
              <AlertCircle className="w-5 h-5" />
              <p className="text-sm font-medium">Failed to send message. Please try again or use direct email.</p>
            </motion.div>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full flex items-center justify-center gap-2 bg-white text-black font-semibold rounded-xl px-8 py-4 hover:bg-neutral-200 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send message
              </>
            )}
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 pt-8 border-t border-white/5 flex flex-wrap items-center gap-4"
        >
          <a
            href="https://github.com/tejinderpa"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#27272a]/40 hover:bg-[#27272a] text-sm text-white/80 hover:text-white border border-white/5 transition-all"
          >
            <GithubSVG className="w-4 h-4" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/tejinderpalsingh5911"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#27272a]/40 hover:bg-[#27272a] text-sm text-white/80 hover:text-white border border-white/5 transition-all"
          >
            <LinkedInSVG className="w-4 h-4" />
            LinkedIn
          </a>
          <a
            href="mailto:tejinderpalsingh941@gmail.com"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#27272a]/40 hover:bg-[#27272a] text-sm text-white/80 hover:text-white border border-white/5 transition-all"
          >
            <Mail className="w-4 h-4" />
            Direct email
          </a>
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center -z-10"
        aria-hidden
      >
        <div
          className="w-[800px] h-[800px] rounded-full opacity-[0.05] blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 60%)",
          }}
        />
      </div>
    </SectionWrapper>
  );
}