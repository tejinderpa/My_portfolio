"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

/* Github brand icon — not in this lucide-react version */
function GithubSVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

import {
  X,
  ArrowRight,
  Bot,
  Scale,
  Database,
  Zap,
  MapPin,
  Globe,
  Shield,
  Layout,
  Cpu,
  MessageSquare,
  Search,
  FileText,
  Activity,
  BrainCircuit,
  Settings,
  GraduationCap,
} from "lucide-react";
import SectionWrapper from "./SectionWrapper";

interface Metric {
  value: string;
  label: string;
}

interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image?: string;
  tags: string[];
  fullTags: string[];
  gradient: string;
  glowColor: string;
  github: string;
  features: { icon: React.ComponentType<{ className?: string }>; text: string }[];
  architecture?: string;
  metrics?: Metric[];
  problemStatement?: string;
  coreIdea?: string;
  pipeline?: { title: string; desc: string }[];
  designDecisions?: { question: string; answer: string }[];
  impact?: string[];
  challenges?: string[];
  futureEnhancements?: string[];
  learnings?: string[];
}

import React from "react";

const projects: Project[] = [
  {
    id: "vakeellink",
    name: "VakeelLink",
    tagline: "AI helps you understand the law. Lawyers help you fight it.",
    image: "data:image/jpeg;base64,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",
    description:
      "VakeelLink is an AI-powered legal-tech platform built to simplify access to legal help in India. It combines a Retrieval-Augmented Generation (RAG) system with a multi-role web application to guide users from legal confusion → legal understanding → verified lawyer consultation. The core idea is to democratize legal awareness by translating complex laws into plain language and connecting users to the right legal professionals.",
    tags: ["FastAPI", "RAG", "Qdrant", "LLaMA 3.3"],
    fullTags: ["React 19", "Tailwind CSS v4", "FastAPI", "Qdrant", "Groq API (LLaMA 3.3 70B)", "MiniLM (384-d)", "Role-Based Access Control (RBAC)"],
    gradient: "from-blue-600 to-indigo-600",
    glowColor: "rgba(99, 102, 241, 0.25)",
    github: "https://github.com/tejinderpa/VakeeL-Link",
    problemStatement: "Legal systems in India are inherently complex: language is difficult for non-lawyers, people don't know which type of lawyer they need, and finding verified professionals is inefficient. This creates a significant gap between legal need and legal access.",
    coreIdea: "VakeelLink solves this with a two-step intelligence model: AI Understanding (natural language mapping to legal domains) followed by Human Expertise (connecting to verified lawyers), ensuring speed without sacrificing accuracy.",
    pipeline: [
      { title: "User Query Input", desc: "User describes their issue in natural language (e.g., 'My husband left me, can I get maintenance?')." },
      { title: "Domain Classification", desc: "AI maps the query to one of 6 domains (Family, Criminal, Consumer, Labour, Constitutional, or Motor Accident)." },
      { title: "Embedding & Search", desc: "Query is converted to a vector using MiniLM and used to retrieve the top 5 relevant legal chunks from 17,000+ indexed documents in Qdrant." },
      { title: "Context Injection", desc: "Retrieved legal acts, sections, and case laws are passed to LLaMA 3.3 via Groq for grounded reasoning." },
      { title: "Structured Generation", desc: "Produces a simplified explanation, citing specific acts and confidence scores, while enforcing mandatory disclaimers." },
      { title: "Lawyer Matching", desc: "Platform recommends verified lawyers based on the identified domain for real-time chat and booking." }
    ],
    features: [
      { icon: Bot, text: "AI Legal Chatbot: Translates complex laws into plain English with cited legal sections" },
      { icon: Scale, text: "Domain-Specific Matching: Intelligent recommendations based on issue classification" },
      { icon: Shield, text: "Verified Onboarding: Lawyer verification via Bar Council ID and Admin approval workflow" },
      { icon: MessageSquare, text: "Real-Time Consultation: Integrated chat and consultation booking between users and lawyers" },
      { icon: Layout, text: "Multi-Role Portals: Dedicated dashboards for Users, Lawyers, and Admins with RBAC" },
      { icon: Search, text: "Transparent Citations: AI outputs include acts, sections, and cases to ensure grounding" },
    ],
    designDecisions: [
      { question: "Why RAG vs Fine-tuning?", answer: "RAG allows for faster updates to legal data, lower costs, and significantly reduces hallucinations by grounding responses in specific documents." },
      { question: "Why MiniLM & Qdrant?", answer: "MiniLM provides fast 384-d inference while Qdrant enables high-performance vector search with efficient domain filtering." },
      { question: "Why Groq (LLaMA 3.3)?", answer: "Groq offers extremely low-latency inference, making the AI legal assistant feel responsive and interactive for urgent queries." }
    ],
    challenges: [
      "Cleaning and structuring inconsistent legal JSONL datasets across 6 diverse domains.",
      "Maintaining high chunk relevance in the RAG pipeline to ensure accurate legal advice.",
      "Designing a robust multi-role frontend architecture with complex state management for independent portals."
    ],
    futureEnhancements: [
      "Multilingual support for regional Indian languages (Hindi, etc.) to increase accessibility.",
      "Fine-tuning specialized legal LLMs (like InLegalBERT) for even higher domain accuracy.",
      "Integrated video consultations and automated legal document generation (contracts, notices)."
    ],
    impact: [
      "Democratizes legal knowledge for non-experts by removing the jargon barrier.",
      "Reduces dependency on expensive initial consultations for basic legal awareness.",
      "Improves efficiency in legal service discovery through verified, data-driven matching."
    ],
    learnings: [
      "Architecting end-to-end AI applications with complex RAG pipelines and vector databases.",
      "Building scalable multi-role systems with strict RBAC and verification workflows.",
      "Balancing AI speed and accuracy in high-stakes domains like legal-tech."
    ],
    metrics: [
      { value: "17K+", label: "Legal chunks indexed" },
      { value: "6", label: "Legal domains covered" },
      { value: "384-d", label: "Embedding size" },
    ],
  },
  {
    id: "pptmind",
    name: "PPT-Mind",
    tagline: "Understanding slides beyond text — vision, structure, and context fused.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPM9nq7wzRrScdsBdPTV7aeh9XRnmMoCM09A&s",
    description:
      "A multimodal AI system that understands PowerPoint presentations by combining layout-aware parsing, vision-language models, and structured context fusion. Unlike tools that treat slides as flat text, it extracts spatial structure, visual semantics (charts, diagrams, UI), and cross-slide narrative flow to generate context-aware explanations, summaries, and speaker notes.",
    tags: ["Gemini", "CLIP", "FastAPI", "Qdrant"],
    fullTags: ["FastAPI", "Celery", "Redis", "PostgreSQL", "Qdrant", "Gemini 1.5 Flash", "LLaVA", "BGE SentenceTransformers", "CLIP", "python-pptx", "OpenCV", "Next.js 14", "Docker"],
    gradient: "from-purple-600 to-violet-600",
    glowColor: "rgba(139, 92, 246, 0.25)",
    github: "https://github.com/tejinderpa/PPT_MIND",
    architecture:
      "Slide Object Modeling (SOM) + Structured Multimodal Context Objects (SMCO) design — each slide becomes a rich object preserving text-visual relationships and spatial hierarchy.",
    features: [
      { icon: Layout, text: "Layout-aware PPT parsing (bounding boxes + hierarchy)" },
      { icon: Cpu, text: "Vision pipeline (Gemini 1.5 Flash / LLaVA for charts)" },
      { icon: BrainCircuit, text: "Context fusion via SMCO" },
      { icon: Activity, text: "Cross-slide narrative reasoning" },
      { icon: Search, text: "Hybrid RAG (CLIP image + BGE text embeddings)" },
      { icon: MessageSquare, text: "Interactive Q&A with contextual grounding" },
      { icon: GraduationCap, text: "Difficulty-adaptive explanations (ELI5 → Expert)" },
    ],
    problemStatement: "Most existing solutions extract raw text using tools like python-pptx, ignoring layout and visual positioning. They cannot interpret diagrams or charts, leading to a significant loss of meaning in technical presentations, architecture diagrams, and data-heavy slides.",
    coreIdea: "Instead of treating slides as flat text, PPT-Mind models each slide as a structured multimodal object (SMCO), enabling reasoning across what is written, what is shown, where it is placed, and how it connects to the broader narrative flow.",
    pipeline: [
      { title: "Ingestion Layer", desc: "Parses PPT structure using python-pptx and renders slides via headless LibreOffice for visual analysis." },
      { title: "Vision Layer", desc: "Detects image regions, classifies type (chart/diagram/UI), and generates structured captions using Gemini/LLaVA." },
      { title: "Context Fusion (SMCO)", desc: "The core innovation: combines text, visual insights, and spatial relationships into a unified context object." },
      { title: "Embedding & Indexing", desc: "Hybrid retrieval system using BGE (text) and CLIP (image) embeddings stored in a Qdrant vector database." },
      { title: "LLM Generation", desc: "Produces grounded slide explanations, full deck summaries, speaker notes, and interactive Q&A." }
    ],
    designDecisions: [
      { question: "SMCO vs Raw Prompting?", answer: "Structured input (SMCO) improves reasoning quality significantly over naive text+caption prompting by preserving spatial hierarchy." },
      { question: "Gemini vs Local Models?", answer: "Gemini 1.5 Flash is used for speed and accuracy; local models like LLaVA are reserved for offline scalability." },
      { question: "Why Hybrid Embeddings?", answer: "Combining CLIP and BGE allows the system to perform both semantic text search and visual similarity search across slides." },
      { question: "Vision Filtering Strategy?", answer: "Decorative images are filtered out to reduce noise and compute costs, focusing only on charts, diagrams, and UI elements." }
    ],
    impact: [
      "Transforms static presentations into interactive, searchable knowledge systems.",
      "Enables complex reasoning across 50+ slides while maintaining narrative continuity.",
      "Provides visual grounding for AI-generated summaries, reducing hallucinations.",
      "Supports domain-specific knowledge extraction from technical and corporate decks."
    ],
    challenges: [
      "Preserving complex layout semantics and spatial hierarchy from PPT files.",
      "Interpreting non-textual information like flowcharts and architecture diagrams.",
      "Aligning extracted text narratives with their corresponding visual elements.",
      "Maintaining context and consistency across long presentation decks."
    ],
    futureEnhancements: [
      "Fine-tuned multimodal models for domain-specific technical slides.",
      "Real-time collaborative annotation and automated slide quality scoring.",
      "Deployment as a scalable SaaS platform for educational institutions."
    ]
  },
  {
    id: "guardian-eye",
    name: "Guardian Eye",
    tagline: "AI-Powered CCTV Threat Intelligence System.",
    image: "https://awnl.se/cdn/shop/articles/the-eye-of-horus-the-omnipresent-guardian-power-526842.jpg?v=1701936349&width=2048",
    description:
      "Guardian Eye is a real-time-inspired AI surveillance analysis system designed to detect, interpret, and explain safety-critical events from video footage. Unlike traditional computer vision pipelines, it performs temporal reasoning across sequences of frames to understand how events unfold over time, transforming raw video into structured intelligence.",
    tags: ["Gemini", "React", "Supabase", "Temporal AI"],
    fullTags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Framer Motion",
      "Supabase Edge Functions",
      "Google Gemini (Multimodal)",
      "FFmpeg",
      "Canvas API",
    ],
    gradient: "from-red-600 to-orange-600",
    glowColor: "rgba(220, 38, 38, 0.25)",
    github: "https://github.com/tejinderpa/Guardian-Eye",
    problemStatement:
      "Traditional surveillance systems operate on frame-level classification, lacking context of motion and interaction. This leads to high false positives (e.g., misclassifying running as violence) and provides no human-readable reasoning for security monitoring.",
    coreIdea:
      "Move beyond isolated frame detection to temporal narrative understanding—interpreting safety-critical events by analyzing the 'Before, During, and After' of an anomaly.",
    pipeline: [
      {
        title: "Frame Extraction",
        desc: "Extracts 16–32 evenly spaced frames from video while maintaining timestamp integrity and temporal consistency.",
      },
      {
        title: "Temporal Structuring",
        desc: "Organizes frames into a sequential narrative for the AI to analyze motion and interaction patterns.",
      },
      {
        title: "Multimodal Analysis",
        desc: "Google Gemini processes the frame sequence to generate structured threat intelligence and event explanations.",
      },
      {
        title: "Intelligent Output",
        desc: "Produces a comprehensive JSON report containing severity, event type, risk prediction, and anomaly timestamps.",
      },
    ],
    features: [
      {
        icon: Activity,
        text: "Temporal Narrative Understanding: Models event progression (Before → During → After) for context.",
      },
      {
        icon: Search,
        text: "Multi-Entity Interaction: Tracks people count and roles like Victim, Aggressor, or Bystander.",
      },
      {
        icon: Shield,
        text: "False Positive Defense: Explicitly verifies motion evidence before flagging anomalies to reduce noise.",
      },
      {
        icon: Bot,
        text: "Explainable AI Reasoning: Provides human-readable justifications for every detection and threat.",
      },
      {
        icon: Zap,
        text: "Severity Classification: Ranks threats from Low to Critical for prioritized security response.",
      },
      {
        icon: Cpu,
        text: "Risk Prediction: Evaluates situational escalation potential (e.g., Argument → Violence).",
      },
    ],
    designDecisions: [
      {
        question: "Why Frame Sampling vs Full Video?",
        answer:
          "Sampled frames allow for fast, scalable inference while preserving enough temporal context for high-level reasoning.",
      },
      {
        question: "Why Client-Side Extraction?",
        answer:
          "Reduces server load and enables faster uploads by processing frames via the Canvas API in the browser.",
      },
      {
        question: "Why Prompt-Based Intelligence?",
        answer:
          "Leveraging multimodal LLMs allows for faster iteration and rich, context-aware explanations without high training costs.",
      },
    ],
    challenges: [
      "Performing robust temporal reasoning from a discrete sequence of static frames.",
      "Maintaining consistency and reducing hallucinations in AI-generated structured outputs.",
      "Designing a surveillance-grade dashboard that visualizes complex threat intelligence intuitively.",
    ],
    futureEnhancements: [
      "Real-time streaming analysis and multi-camera correlation for site-wide monitoring.",
      "Automated alert systems via SMS, email, and webhooks for immediate incident response.",
      "Edge deployment for low-latency inference and batch video processing for forensics.",
    ],
    impact: [
      "Bridges the gap between simple object detection and real-world surveillance intelligence.",
      "Enhances forensic usability by providing clear timelines and human-readable audit trails.",
      "Improves security reliability by significantly reducing false alarms through contextual verification.",
    ],
    learnings: [
      "Developing complex multimodal prompts for consistent temporal reasoning and JSON structured outputs.",
      "Orchestrating serverless workflows with Supabase Edge Functions for AI analysis.",
      "Building reactive dashboards for high-density information display in security contexts.",
    ],
  },
  {
    id: "sharenest",
    name: "ShareNest",
    tagline: "Connecting communities through smart donation workflows.",
    image: "data:image/jpeg;base64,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",
    description:
      "ShareNest is a full-stack community-driven platform designed to facilitate the donation and redistribution of essential items between individuals and NGOs. By enabling location-aware discovery and verified organizational participation, it transforms informal donation efforts into a transparent, scalable, and technology-driven ecosystem.",
    tags: ["React", "Node.js", "MongoDB", "Geolocation API"],
    fullTags: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "JWT",
      "Geolocation API",
    ],
    gradient: "from-emerald-500 to-teal-600",
    glowColor: "rgba(16, 185, 129, 0.25)",
    github: "https://github.com/tejinderpa/Share-Space",
    problemStatement:
      "Despite the abundance of reusable goods, a disconnect exists between donors and those in need (individuals/NGOs). Traditional systems lack local discovery, structured tracking, and verification, leading to poor coordination and limited trust.",
    coreIdea:
      "ShareNest bridges the gap between donors and recipients through a location-aware, verified ecosystem that ensures essential items reach the right hands with transparency and accountability.",
    pipeline: [
      {
        title: "Donation Listing",
        desc: "User logs in, creates a donation listing with item details and images, and makes it available for discovery.",
      },
      {
        title: "Discovery & Filter",
        desc: "Recipients browse items nearby using geolocation filtering and radius-based querying.",
      },
      {
        title: "Request Management",
        desc: "Recipients send a request; the system checks availability and triggers owner approval workflows.",
      },
      {
        title: "Lifecycle Update",
        desc: "Upon approval/rejection, the item status is updated (Available → Requested → Donated) to ensure consistency.",
      },
    ],
    architecture:
      "Modular client-server architecture with a RESTful backend handling business logic, authentication, and request processing. Features a location-intelligence layer for radius-based querying and a 3-tier role-based access control system.",
    features: [
      { icon: MapPin, text: "Location-Based Discovery: Detect user location and show nearby items within a radius" },
      { icon: Zap, text: "Donation Lifecycle: Track item status from Available to Donated with state machine logic" },
      { icon: Globe, text: "NGO Module: Campaign creation for bulk requests and verified item acquisition" },
      { icon: Shield, text: "Trust & Verification: NGO registration verification and admin moderation panel" },
      { icon: Layout, text: "Role-Based Access: Dedicated portals for Users, NGOs, and Admins via RBAC" },
      { icon: Activity, text: "Request Handling: Real-time approval/rejection workflows for item owners" },
    ],
    designDecisions: [
      {
        question: "Why RESTful API design?",
        answer:
          "Ensures scalability and modularity, allowing for future migrations to microservices or mobile app integrations.",
      },
      {
        question: "Why Role-Based Authorization?",
        answer:
          "Enforces strict separation of concerns between regular users, NGOs, and admins to prevent misuse and spam.",
      },
      {
        question: "How is consistency ensured?",
        answer:
          "Implemented item lifecycle states and validation checks to avoid ambiguity and race conditions in transactions.",
      },
    ],
    challenges: [
      "Managing a complex multi-role system with varying permission levels across different modules.",
      "Ensuring real-time relevance through efficient geolocation filtering and radius-based querying.",
      "Preventing misuse and spam through a robust NGO verification and admin moderation system.",
    ],
    futureEnhancements: [
      "Real-time notifications via WebSockets for instant request and approval updates.",
      "AI-based item recommendation system to match donations with the most relevant campaigns.",
      "Logistics integration for automated pickup/delivery scheduling and a trust-based scoring system.",
    ],
    impact: [
      "Encourages sustainable consumption by bridging the gap between donors and recipients.",
      "Supports NGOs with structured resource acquisition and large-scale campaign capabilities.",
      "Promotes a community-driven sharing economy through transparent and technology-driven workflows.",
    ],
    learnings: [
      "Architecting end-to-end community platforms with complex multi-stakeholder workflows.",
      "Integrating geolocation APIs for spatial discovery and radius-based data filtering.",
      "Building secure multi-role systems with strict verification and moderation logic.",
    ],
  },
  {
    id: "synthlab",
    name: "SynthLab",
    tagline: "Modular Synthetic Data Generation & ML Learning Playground.",
    image: "data:image/jpeg;base64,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",
    description:
      "SynthLab is a modular synthetic data generation and experimentation platform designed to bridge the gap between data creation and conceptual understanding in machine learning. Unlike traditional tools that only generate mock data, this project treats data generation as a controlled simulation environment where users can define statistical properties, inject imperfections, and observe downstream effects.",
    tags: ["React", "Next.js", "Node.js", "Chart.js"],
    fullTags: ["React.js", "Next.js", "Tailwind CSS", "Node.js", "Express", "Chart.js", "Recharts", "Statistical functions", "Vercel"],
    gradient: "from-orange-500 to-amber-600",
    glowColor: "rgba(249, 115, 22, 0.25)",
    github: "https://github.com/tejinderpa/Data_for_learning",
    problemStatement: "Most students and developers face two key issues: 1) Lack of Good Datasets (real-world data is often messy, undocumented, or hard to find) and 2) Shallow Understanding of ML Concepts (concepts like gradient descent or overfitting are often learned theoretically rather than intuitively).",
    coreIdea: "SynthLab addresses both by allowing controlled dataset creation, enabling interactive experimentation with parameters, and providing a sandbox for observing ML behavior in real-time.",
    pipeline: [
      { title: "Base Data Generation", desc: "Generates initial dataset schema supporting numerical, categorical, and boolean types." },
      { title: "Distribution Application", desc: "Applies statistical distributions including Normal (Gaussian), Uniform, and custom ranges." },
      { title: "Noise Injection", desc: "Adds controlled randomness to simulate real-world inconsistencies and edge cases." },
      { title: "Missing Value Injection", desc: "Introduces null values based on probability to simulate imperfect real-world datasets." },
      { title: "Validation Layer", desc: "Ensures schema consistency and checks constraints like ranges and data types." },
      { title: "Formatting & Export", desc: "Converts generated datasets into usable formats like CSV and JSON." }
    ],
    features: [
      { icon: Cpu, text: "Data Generation Engine: Fully customizable schema with 10,000+ rows scalability" },
      { icon: Activity, text: "Real-Time Preview System: Immediate feedback on parameter changes with sample outputs" },
      { icon: Settings, text: "Parameter Control Interface: Interactive sliders for mean, variance, noise, and missing data" },
      { icon: FileText, text: "Export System: One-click dataset download in CSV/JSON formats" },
      { icon: BrainCircuit, text: "Experimentation Playground: Observe how noise and missing values affect model behavior" },
      { icon: GraduationCap, text: "Educational Modules: Visualized gradient descent and loss function behavior" },
    ],
    designDecisions: [
      { question: "Why Pipeline Architecture?", answer: "Separates concerns cleanly and makes each stage independently extendable for future additions like advanced noise models." },
      { question: "Why Real-Time Preview?", answer: "Reduces trial-and-error friction and encourages exploration of statistical parameters." },
      { question: "Focus on Modularity?", answer: "Ensures each stage can be modified, replaced, or upgraded without affecting the rest of the generation engine." }
    ],
    challenges: [
      "Balancing Flexibility vs Simplicity: Avoiding an overwhelming UI while providing enough options for power users.",
      "Data Consistency: Ensuring valid outputs after multiple sequential transformations.",
      "Performance: Handling large datasets efficiently without causing UI lag during generation."
    ],
    futureEnhancements: [
      "More distributions (exponential, binomial) and better data visualizations.",
      "ML model integration to train directly on generated data within the platform.",
      "Correlated feature generation and a full ML experimentation lab with algorithm comparison."
    ],
    impact: [
      "Students: Learn ML concepts interactively through visual experimentation.",
      "Developers: Generate high-quality test datasets quickly for application prototyping.",
      "Researchers: Simulate controlled experiments with precise statistical parameters.",
      "Portfolio Gold: Demonstrates full-stack engineering with a product-focused mindset."
    ],
    learnings: [
      "Full-stack engineering and system design thinking in a data-centric context.",
      "Bridging theoretical ML concepts with practical, interactive implementations.",
      "Product mindset: balancing user flexibility with a streamlined experience."
    ]
  },
  {
    id: "civicpulse",
    name: "CivicPulse",
    tagline: "Turning citizen complaints into structured, actionable governance data.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTFpv_-9xBMbK5M4ghHWBTIFUpWbcHiRhyPQ&s",
    description:
      "An AI-driven civic reporting platform that enhances raw citizen complaints into structured, actionable data using NLP and semantic intelligence. Handles multilingual inputs, deduplicates issues via semantic similarity, enriches vague locations into geospatial data, and categorizes complaints for governance prioritization.",
    tags: ["Next.js", "OpenAI Embeddings", "Supabase", "NLP"],
    fullTags: ["Next.js (App Router)", "Tailwind CSS", "Supabase (PostgreSQL + Auth)", "OpenAI Embeddings", "Cosine Similarity", "NLP pipelines"],
    gradient: "from-red-500 to-rose-600",
    glowColor: "rgba(239, 68, 68, 0.25)",
    github: "https://github.com/tejinderpa/Civic_pulse",
    architecture:
      "Multilingual NLP normalization pipeline feeds into a semantic embedding layer. Cosine similarity deduplication runs before geospatial enrichment, so only unique, location-resolved complaints reach the governance categorization layer.",
    features: [
      { icon: Search, text: "AI-based duplicate detection (cosine similarity + embeddings)" },
      { icon: MapPin, text: "Location intelligence from vague descriptions" },
      { icon: Globe, text: "Multilingual normalization pipeline" },
      { icon: Zap, text: "Real-time issue categorization" },
      { icon: Database, text: "Scalable Supabase backend" },
    ],
    problemStatement: "Urban civic platforms face several recurring challenges: Duplicate Reports (redundancy), Vague Location Descriptions (lack of precise geolocation), Multilingual Inputs (standardization difficulty), and Unstructured Data (difficult to categorize and prioritize).",
    coreIdea: "Instead of treating complaints as static entries, CivicPulse processes them through an AI pipeline that understands intent, enhances missing info, detects semantic similarity, and converts everything into structured data.",
    pipeline: [
      { title: "Input Layer", desc: "Citizen submits complaint (text + optional location)" },
      { title: "AI Processing Layer", desc: "Language detection, translation, location extraction, and semantic embedding generation." },
      { title: "Similarity Engine", desc: "Compares new complaints with existing ones using vector embeddings and cosine similarity." },
      { title: "Data Storage", desc: "Structured storage in Supabase with translated text, coordinates, and similarity scores." },
      { title: "Output Layer", desc: "Clean, deduplicated, and enriched reports ready for governance analysis." }
    ],
    designDecisions: [
      { question: "Why Embeddings Instead of Keyword Matching?", answer: "Keyword-based systems fail when wording differs. Embeddings capture semantic meaning, making duplicate detection far more robust." },
      { question: "Why Store Both Original & Translated Text?", answer: "Preserves user authenticity while enabling standardized processing and multilingual analytics." },
      { question: "Why API-Based Modular AI Layer?", answer: "Keeps the system scalable, allows independent upgrades of AI components, and makes integration flexible." }
    ],
    impact: [
      "Reduces Redundancy by preventing multiple entries for the same issue.",
      "Improves Data Quality by converting noisy inputs into structured datasets.",
      "Enhances Decision Making with clean, prioritized data.",
      "Supports Multilingual Communities making the system accessible and unified."
    ],
    challenges: [
      "Handling high similarity edge cases where complaints are related but not identical.",
      "Processing ambiguous location descriptions into precise coordinates.",
      "Balancing accuracy vs performance in real-time similarity checks."
    ],
    futureEnhancements: [
      "Clustering similar complaints into broader issue groups.",
      "Adding priority scoring based on severity and impact.",
      "Integrating map-based visualization and real-time dashboards."
    ],
    learnings: [
      "Practical application of NLP and semantic intelligence in real-world systems.",
      "Designing and deploying modular AI pipelines in production.",
      "Importance of data normalization and enrichment before storage."
    ]
  },
];

// Helper component for Portal
function Portal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;
  return createPortal(children, document.body);
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      document.body.style.overscrollBehavior = "none";
      document.documentElement.style.overflow = "hidden";
      document.documentElement.style.overscrollBehavior = "none";
    } else {
      document.body.style.overflow = "unset";
      document.body.style.overscrollBehavior = "unset";
      document.documentElement.style.overflow = "unset";
      document.documentElement.style.overscrollBehavior = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      document.body.style.overscrollBehavior = "unset";
      document.documentElement.style.overflow = "unset";
      document.documentElement.style.overscrollBehavior = "unset";
    };
  }, [selectedProject]);

  return (
    <SectionWrapper id="projects" className="relative">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="space-y-4 text-center lg:text-left">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            Things I&apos;ve Built
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl text-muted-foreground text-lg"
          >
            Projects at the intersection of AI, systems design, and real-world utility.
          </motion.p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onClick={() => setSelectedProject(project)}
              style={{
                "--glow-color": project.glowColor,
              } as React.CSSProperties}
              className="group cursor-pointer relative glass-card overflow-hidden md:hover:scale-[1.02] transition-all duration-500 min-h-[48px] w-full"
              onMouseEnter={(e) => {
                if (window.innerWidth >= 768) {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px ${project.glowColor}`;
                }
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "";
              }}
            >
              {/* Card Background Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-5 group-hover:opacity-12 transition-opacity duration-500`}
              />

              <div className="p-4 md:p-6 space-y-4 md:space-y-6 relative z-10">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 relative h-44 md:h-48">
                    <Image
                      src={project.image || "/me.jpg"}
                      alt={project.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-bold text-white group-hover:text-white transition-colors">
                    {project.name}
                  </h3>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 text-muted-foreground hover:text-white transition-all"
                  >
                    <GithubSVG className="w-5 h-5" />
                  </a>
                </div>

                <p className="text-muted-foreground/90 line-clamp-2">{project.tagline}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 min-h-[32px] flex items-center rounded-full text-xs font-medium bg-white/5 border border-white/10 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 flex items-center text-accent font-semibold text-sm group/btn min-h-[44px]">
                  View Details
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                </div>
              </div>

              {/* Bottom gradient sweep on hover */}
              <div
                className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r ${project.gradient} w-0 group-hover:w-full transition-all duration-700`}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ─── Modal / Drawer ─── */}
      <AnimatePresence>
        {selectedProject && (
          <Portal>
            <div 
              key="modal-container"
              className="fixed inset-0 z-[100] flex items-end md:items-center justify-center md:p-6 overflow-hidden"
              data-lenis-prevent
            >
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
              />

              {/* Modal Panel */}
              <motion.div
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="relative w-full max-w-5xl h-[90vh] md:h-auto md:max-h-[90vh] bg-[#0a0a0f] overflow-hidden flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.5)] md:shadow-[0_30px_100px_rgba(0,0,0,0.9)] rounded-t-3xl md:rounded-3xl border-t md:border border-white/10 mt-auto md:mt-0"
              >
                {/* Drag handle for mobile */}
                <div className="md:hidden flex justify-center pt-3 pb-1 absolute top-0 left-0 right-0 z-30">
                  <div className="w-12 h-1.5 bg-white/20 rounded-full" />
                </div>
                
                {/* ── Modal Hero Header ── */}
                <div
                  className={`relative overflow-hidden bg-gradient-to-br ${selectedProject.gradient} shrink-0 pt-6 md:pt-0`}
                  style={{ borderTopLeftRadius: "1.5rem", borderTopRightRadius: "1.5rem" }}
                >
                  {/* Animated dot-grid texture */}
                  <div
                    className="absolute inset-0 opacity-[0.12]"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)",
                      backgroundSize: "22px 22px",
                    }}
                  />

                  {/* Inner glow spot */}
                  <div className="absolute -top-12 -left-12 w-52 h-52 rounded-full bg-white/10 blur-3xl pointer-events-none" />
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-black/20 blur-2xl pointer-events-none" />

                  {/* Scrim for depth */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/50 pointer-events-none" />

                  {/* Close button */}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/25 hover:scale-110 transition-all duration-200"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* Header content */}
                  <div className="relative z-10 flex items-center gap-5 px-7 pt-7 pb-8">
                    {/* Project avatar */}
                    <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-white/15 backdrop-blur border border-white/30 flex items-center justify-center shadow-lg">
                      <span className="text-2xl font-black text-white tracking-tight">
                        {selectedProject.name.slice(0, 2).toUpperCase()}
                      </span>
                    </div>

                    {/* Text block */}
                    <div className="min-w-0 flex-1">
                      <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-none drop-shadow-sm">
                        {selectedProject.name}
                      </h2>
                      <p className="text-white/75 mt-2 text-xs md:text-sm line-clamp-1 font-medium">
                        {selectedProject.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Wavy bottom edge */}
                  <div className="relative h-6 -mb-px overflow-hidden">
                    <svg
                      viewBox="0 0 1200 24"
                      preserveAspectRatio="none"
                      className="absolute bottom-0 left-0 w-full h-full"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0,12 C200,24 400,0 600,12 C800,24 1000,0 1200,12 L1200,24 L0,24 Z"
                        fill="#0a0a0f"
                      />
                    </svg>
                  </div>
                </div>

                {/* ── Modal Content ── */}
                <div 
                  className="flex-1 overflow-y-auto p-8 md:p-12 [scrollbar-width:thin] [scrollbar-color:#1e1e2e_transparent]"
                  data-lenis-prevent
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">

                    {/* Left Column ─ Description · Architecture · Features */}
                    <div className="lg:col-span-2 space-y-10">

                      <section className="space-y-3">
                        <h4 className="text-accent uppercase tracking-widest text-xs font-bold">The Project</h4>
                        <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                          {selectedProject.description}
                        </p>
                      </section>

                      {selectedProject.problemStatement && (
                        <section className="space-y-3">
                          <h4 className="text-accent uppercase tracking-widest text-xs font-bold">The Problem</h4>
                          <p className="text-muted-foreground text-base leading-relaxed">
                            {selectedProject.problemStatement}
                          </p>
                        </section>
                      )}

                      {selectedProject.coreIdea && (
                        <section className="space-y-3">
                          <h4 className="text-accent uppercase tracking-widest text-xs font-bold">The Core Idea</h4>
                          <div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
                            <p className="text-white/90 text-base italic leading-relaxed">
                              &quot;{selectedProject.coreIdea}&quot;
                            </p>
                          </div>
                        </section>
                      )}

                      {selectedProject.pipeline && (
                        <section className="space-y-6">
                          <h4 className="text-accent uppercase tracking-widest text-xs font-bold">System Pipeline</h4>
                          <div className="space-y-4">
                            {selectedProject.pipeline.map((step, i) => (
                              <div key={i} className="relative pl-8 border-l border-white/10 pb-4 last:pb-0">
                                <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-accent" />
                                <h5 className="text-white font-bold text-sm mb-1">{step.title}</h5>
                                <p className="text-muted-foreground text-xs leading-relaxed">{step.desc}</p>
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      {selectedProject.architecture && !selectedProject.pipeline && (
                        <section className="space-y-3">
                          <h4 className="text-accent uppercase tracking-widest text-xs font-bold">
                            Architecture Highlights
                          </h4>
                          <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/8 text-muted-foreground/80 leading-relaxed text-sm italic">
                            {selectedProject.architecture}
                          </div>
                        </section>
                      )}

                      <section className="space-y-4">
                        <h4 className="text-accent uppercase tracking-widest text-xs font-bold">Key Features</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedProject.features.map((feature, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.04] border border-white/8 hover:border-white/15 transition-colors"
                            >
                              <feature.icon className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                              <span className="text-sm text-white/80 leading-snug">{feature.text}</span>
                            </div>
                          ))}
                        </div>
                      </section>

                      {selectedProject.designDecisions && (
                        <section className="space-y-6">
                          <h4 className="text-accent uppercase tracking-widest text-xs font-bold">Design Decisions & Trade-offs</h4>
                          <div className="space-y-4">
                            {selectedProject.designDecisions.map((dec, i) => (
                              <div key={i} className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                                <h5 className="text-white text-sm font-bold flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                  {dec.question}
                                </h5>
                                <p className="text-muted-foreground text-xs leading-relaxed pl-3.5">
                                  {dec.answer}
                                </p>
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      {selectedProject.challenges && (
                        <section className="space-y-4">
                          <h4 className="text-accent uppercase tracking-widest text-xs font-bold">Challenges Faced</h4>
                          <ul className="space-y-2">
                            {selectedProject.challenges.map((challenge, i) => (
                              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground italic">
                                <span className="mt-1.5 w-1 h-1 rounded-full bg-red-500/50 shrink-0" />
                                {challenge}
                              </li>
                            ))}
                          </ul>
                        </section>
                      )}

                      {selectedProject.learnings && (
                        <section className="space-y-4">
                          <h4 className="text-accent uppercase tracking-widest text-xs font-bold">Key Learnings</h4>
                          <div className="flex flex-wrap gap-3">
                            {selectedProject.learnings.map((learning, i) => (
                              <div key={i} className="px-4 py-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-emerald-400/90 text-xs">
                                {learning}
                              </div>
                            ))}
                          </div>
                        </section>
                      )}
                    </div>

                    {/* Right Column ─ Metrics · Stack · GitHub CTA */}
                    <div className="space-y-10">

                      {selectedProject.metrics && (
                        <section className="space-y-4">
                          <h4 className="text-accent uppercase tracking-widest text-xs font-bold">Key Metrics</h4>
                          <div className="space-y-4">
                            {selectedProject.metrics.map((metric, i) => (
                              <div
                                key={i}
                                className="p-4 rounded-2xl bg-white/[0.04] border border-white/8"
                              >
                                <div className="text-3xl font-black text-white tracking-tight">
                                  {metric.value}
                                </div>
                                <div className="text-xs text-muted-foreground mt-1 font-medium">
                                  {metric.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      {selectedProject.impact && (
                        <section className="space-y-4">
                          <h4 className="text-accent uppercase tracking-widest text-xs font-bold">Impact & Value</h4>
                          <div className="space-y-3">
                            {selectedProject.impact.map((item, i) => (
                              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-accent/5 border border-accent/10">
                                <Zap className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                                <p className="text-xs text-white/80">{item}</p>
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      {selectedProject.futureEnhancements && (
                        <section className="space-y-4">
                          <h4 className="text-accent uppercase tracking-widest text-xs font-bold">Future Roadmap</h4>
                          <ul className="space-y-2">
                            {selectedProject.futureEnhancements.map((item, i) => (
                              <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                                <div className="w-1 h-1 rounded-full bg-accent" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </section>
                      )}

                      <section className="space-y-4">
                        <h4 className="text-accent uppercase tracking-widest text-xs font-bold">Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.fullTags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/20 text-accent text-xs font-semibold"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </section>

                      <section>
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center justify-center gap-2 py-3.5 bg-white text-black font-bold rounded-xl hover:bg-white/90 transition-all hover:scale-[1.02] active:scale-95 text-sm"
                        >
                          <GithubSVG className="w-5 h-5" />
                          View Source Code
                        </a>
                      </section>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Portal>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
