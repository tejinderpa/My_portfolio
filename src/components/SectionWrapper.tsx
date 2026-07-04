"use client";

import { motion } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";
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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const updateIsMobile = () => setIsMobile(mediaQuery.matches);
    updateIsMobile();

    mediaQuery.addEventListener("change", updateIsMobile);
    return () => mediaQuery.removeEventListener("change", updateIsMobile);
  }, []);

  const revealOffset = isMobile ? 16 : 40;
  const revealBlur = isMobile ? 6 : 20;
  const viewportAmount = isMobile ? 0.04 : 0.15;
  const revealDuration = isMobile ? 0.65 : 1.2;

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
        initial={{ opacity: 0, filter: `blur(${revealBlur}px)`, y: revealOffset }}
        whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        viewport={{ once: true, amount: viewportAmount }}
        transition={{
          duration: revealDuration,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </motion.section>
  );
}
