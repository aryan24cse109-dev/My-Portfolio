"use client";

// Adapted from Motion Primitives Text Morph, © 2024 ibelick. MIT.
import { AnimatePresence, motion } from "motion/react";
import { useId } from "react";
import { useEffectiveMotion } from "@/components/motion";

export function TextMorph({ children }: { children: string }) {
  const id = useId();
  const reduced = useEffectiveMotion();
  const counts: Record<string, number> = {};

  return <h2 aria-label={children}><AnimatePresence initial={false}>
    {children.split(" ").map((word, wordIndex) => <span className="cin-morph-token" key={wordIndex} aria-hidden="true">
      {Array.from(word).map((character) => {
        const char = character.toLowerCase();
        const layoutId = id + "-" + char + (counts[char] = (counts[char] ?? 0) + 1);
        return <motion.span key={layoutId} layoutId={reduced ? undefined : layoutId}
          className="inline-block" initial={reduced ? false : { opacity: .4 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : .21 }}>{character}</motion.span>;
      })}
    </span>)}
  </AnimatePresence></h2>;
}
