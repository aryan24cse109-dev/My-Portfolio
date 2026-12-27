"use client";

// Adapted from Motion Primitives Text Effect, © 2024 ibelick. MIT.
import { motion, type Variants } from "motion/react";
import { useEffectiveMotion } from "@/components/motion";

const segment: Variants = {
  hidden: { opacity: .38, y: 5 },
  visible: { opacity: 1, y: 0, transition: { duration: .26, ease: "easeOut" } },
};

export function TextEffect({ children, as = "span", per = "word", delay = 0 }: {
  children: string; as?: "span" | "strong" | "h2" | "h3"; per?: "word" | "char"; delay?: number;
}) {
  const reduced = useEffectiveMotion();
  const Tag = motion[as];
  const tokens = per === "char" ? Array.from(children) : children.split(/(\s+)/);
  return <Tag initial={reduced ? false : "hidden"} animate="visible" variants={{
    hidden: {}, visible: { transition: { delayChildren: reduced ? 0 : delay, staggerChildren: reduced ? 0 : .045 } },
  }}>
    <span className="sr-only">{children}</span>
    {tokens.map((token, index) => /^\s+$/.test(token) ? token :
      <motion.span className="cin-reveal-word inline-block" key={index} aria-hidden="true" variants={segment}>{token}</motion.span>)}
  </Tag>;
}
