"use client";

import { motion } from "motion/react";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const storageKey = "portfolio-motion-preference";
const MotionPreference = createContext<{
  reduced: boolean;
  systemReduced: boolean;
  paused: boolean;
  setPaused: (paused: boolean) => void;
}>({ reduced: false, systemReduced: false, paused: false, setPaused: () => {} });

export function MotionPreferences({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [systemReduced, setSystemReduced] = useState(false);
  const reduced = paused || systemReduced;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateSystem = () => setSystemReduced(query.matches);
    const updateVisibility = () => {
      document.documentElement.dataset.visibility = document.visibilityState;
    };
    const updatePreference = () => {
      try { setPaused(localStorage.getItem(storageKey) === "reduced"); }
      catch { /* Motion can still be paused for this document. */ }
    };
    updateSystem();
    updateVisibility();
    updatePreference();
    query.addEventListener("change", updateSystem);
    document.addEventListener("visibilitychange", updateVisibility);
    window.addEventListener("storage", updatePreference);
    return () => {
      query.removeEventListener("change", updateSystem);
      document.removeEventListener("visibilitychange", updateVisibility);
      window.removeEventListener("storage", updatePreference);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
  }, [reduced]);

  return <MotionPreference.Provider value={{ reduced, systemReduced, paused, setPaused }}>
    {children}
  </MotionPreference.Provider>;
}

export function useEffectiveMotion() {
  return useContext(MotionPreference).reduced;
}

export function Reveal({ children, className = "", delay = 0 }: {
  children: ReactNode; className?: string; delay?: number;
}) {
  const reduced = useEffectiveMotion();
  return <motion.div
    className={"mc-motion-frame " + className}
    initial={false}
    whileInView={reduced ? {} : { y: [6, 0], opacity: [0.86, 1] }}
    viewport={{ once: true, amount: "some" }}
    transition={{ duration: 0.34, delay: Math.min(delay, 0.24), ease: "easeOut" }}
  >{children}</motion.div>;
}

export function RouteTransition({ children }: { children: ReactNode }) {
  const reduced = useEffectiveMotion();
  return <motion.div
    className="mc-motion-frame route-transition"
    initial={reduced ? false : { y: 5, opacity: 0.92 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: reduced ? 0 : 0.22, ease: "easeOut" }}
  >{children}</motion.div>;
}
