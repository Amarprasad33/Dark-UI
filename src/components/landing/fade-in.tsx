"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

const ENTER = {
  offsetY: 12, // px
  blur: 4, // px
  duration: 0.6, // s
  ease: [0.23, 1, 0.32, 1] as const, // ease-out-quint
  viewport: { once: true, margin: "-60px" },
};

const TAGS = { div: motion.div, li: motion.li, section: motion.section };

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: keyof typeof TAGS;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  className = "",
  as = "div",
}) => {
  const reduce = useReducedMotion();
  const Tag = TAGS[as];

  return (
    <Tag
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, y: ENTER.offsetY, filter: `blur(${ENTER.blur}px)` }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={ENTER.viewport}
      transition={{ duration: ENTER.duration, ease: ENTER.ease, delay }}
      className={className}
    >
      {children}
    </Tag>
  );
};
