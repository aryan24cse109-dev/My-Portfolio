"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useEffectiveMotion } from "@/components/motion";

type Timeline = ReturnType<(typeof import("gsap"))["gsap"]["timeline"]>;

export function useMaterialization(cues: readonly number[], armed = true) {
  const reduced = useEffectiveMotion();
  const [stage, setStage] = useState(cues.length);
  const timeline = useRef<Timeline>(null);
  const skipped = useRef(false);
  const skip = useCallback(() => {
    skipped.current = true;
    timeline.current?.kill();
    setStage(cues.length);
  }, [cues]);

  useEffect(() => {
    if (!armed || reduced || skipped.current || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage(cues.length);
      return;
    }
    let disposed = false;
    setStage(0);
    function syncVisibility() {
      timeline.current?.paused(document.hidden);
    }
    document.addEventListener("visibilitychange", syncVisibility);
    void import("gsap").then(({ gsap }) => {
      if (disposed || skipped.current) return;
      const sequence = gsap.timeline({ paused: document.hidden });
      timeline.current = sequence;
      cues.forEach((time, index) => sequence.call(() => setStage(index + 1), [], time));
    }).catch(() => { if (!disposed) setStage(cues.length); });
    return () => {
      disposed = true;
      timeline.current?.kill();
      timeline.current = null;
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, [armed, cues, reduced]);

  return { stage, skip, playing: armed && stage < cues.length };
}
