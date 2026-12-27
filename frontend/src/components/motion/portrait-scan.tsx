"use client";

import { useEffect, useRef } from "react";
import { useEffectiveMotion } from "@/components/motion";

export function PortraitScan({ enabled = true }: { enabled?: boolean }) {
  const layer = useRef<HTMLDivElement>(null);
  const reduced = useEffectiveMotion();

  useEffect(() => {
    const root = layer.current;
    if (!root || !enabled || reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let stop: (() => void) | undefined;
    void import("gsap").then(({ gsap }) => {
      if (disposed) return;
      const sweep = gsap.fromTo(root.querySelector(".cin-scan-line"), { top: "0%" }, {
        top: "100%", duration: 4.6, repeat: -1, repeatDelay: .6, ease: "none",
      });
      function visibility() { sweep.paused(document.hidden); }
      document.addEventListener("visibilitychange", visibility);
      visibility();
      stop = () => { document.removeEventListener("visibilitychange", visibility); sweep.revert(); };
    }).catch(() => {});
    return () => { disposed = true; stop?.(); };
  }, [enabled, reduced]);

  return <div className="cin-scan" ref={layer} aria-hidden="true"><i className="cin-scan-line" /></div>;
}
