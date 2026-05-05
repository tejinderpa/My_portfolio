"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  id: string;
  className?: string;
  fullHeight?: boolean;
}

export default function SectionWrapper({
  children,
  id,
  className,
  fullHeight = true,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      className={cn(
        "relative flex flex-col justify-center px-6 md:px-12 lg:px-24 py-32",
        fullHeight && "min-h-screen",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, filter: "blur(20px)", y: 40 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ 
          duration: 1.2, 
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        {children}
      </motion.div>
    </motion.section>
  );
}
