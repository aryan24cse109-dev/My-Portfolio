"use client";

import { useEffect, useRef, useId } from "react";
import { DepartmentLink } from "@/components/ui/department-link";
import type { Department } from "@/lib/routes";
import { createPortal } from "react-dom";
import { ArrowRight } from "lucide-react";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { useEffectiveMotion } from "@/components/motion";

export function SignalField({ className = "" }: { className?: string }) {
  const waves = Array.from({ length: 9 }, (_, index) => {
    const points = Array.from({ length: 81 }, (_, step) => {
      const x = step * 15;
      const envelope = Math.sin(step / 80 * Math.PI) ** 2;
      const y = 195 + index * 14 + Math.sin(step * .39 + index * .31) * (18 + index * 3) * envelope
        + Math.sin(step * .115 + index) * 68 * envelope;
      return x + "," + y.toFixed(1);
    });
    return <polyline key={index} points={points.join(" ")} style={{ animationDelay: -index * .19 + "s" }} />;
  });
  return <svg className={"cin-signal-field " + className} viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g>{waves}</g><path className="cin-wave-axis" d="M0 250H1200" />
  </svg>;
}

export function SignalInterlude({ title, subtitle, variant = "warning", onDone, onSkip = onDone, next: nextDepartment }: {
  title: string; subtitle?: string; variant?: "warning" | "radio" | "success"; onDone: () => void; onSkip?: () => void; next?: Department;
}) {
  const scene = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLAnchorElement>(null);
  const reduced = useEffectiveMotion();
  const id = useId();

  useEffect(() => {
    let disposed = false;
    let revert: (() => void) | undefined;
    const timer = window.setTimeout(onDone, variant === "radio" ? 3500 : variant === "success" ? 2440 : 1880);
    const previous = document.activeElement;
    const control = skip.current;
    control?.focus({ preventScroll: true });
    if (!reduced && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      void import("gsap").then(({ gsap }) => {
        if (disposed || !scene.current) return;
        const context = gsap.context(() => {
          gsap.fromTo(".cin-alert-hud", { scale: .73, opacity: .35, rotate: -15 }, { scale: 1, opacity: 1, rotate: 0, duration: .7, ease: "power3.out" });
          gsap.fromTo(".cin-alert-brackets", { scale: 1.12 }, { scale: 1, duration: .58, ease: "power2.out" });
        }, scene.current);
        revert = () => context.revert();
      }).catch(() => {});
    }
    return () => {
      disposed = true;
      clearTimeout(timer);
      revert?.();
      if (document.activeElement === control && previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [onDone, reduced, variant]);

  if (typeof document === "undefined") return null;
  return createPortal(<div ref={scene} className={"cin-interlude cin-interlude-" + variant} role={variant === "success" ? "status" : "dialog"}
    aria-modal={variant === "success" ? undefined : true} aria-labelledby={id}
    onKeyDown={(event) => {
      if (event.key === "Escape") onSkip();
      if (event.key === "Tab") {
        event.preventDefault();
        if (next.current && document.activeElement === skip.current) next.current.focus();
        else skip.current?.focus();
      }
    }}>
    {variant === "radio" && <>
      <SignalField />
      <span className="cin-radio-sweep" aria-hidden="true" />
      <span className="cin-radio-pulse" aria-hidden="true" />
    </>}
    <svg className="cin-alert-hud" viewBox="0 0 600 600" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <circle cx="300" cy="300" r="273" strokeWidth="1" strokeDasharray="2 11" opacity=".46" />
        <circle cx="300" cy="300" r="248" strokeWidth="3" strokeDasharray="118 34 8 21 130 81" className="cin-hud-spin" />
        <circle cx="300" cy="300" r="209" strokeWidth="1" strokeDasharray="53 14 3 14" opacity=".65" />
        <circle cx="300" cy="300" r="178" strokeWidth="1" className="cin-hud-ping" />
        <path d="M300 11V46M300 553V589M11 300H47M553 300H589" strokeWidth="2" />
      </g>
    </svg>
    <div className="cin-alert-brackets" aria-hidden="true" />
    <div className="cin-alert-copy">
      {subtitle && <p>{subtitle}</p>}
      <div id={id}><TextEffect as="strong" delay={variant === "radio" ? .56 : .12}>{title}</TextEffect></div>
    </div>
    <button ref={skip} type="button" className="cin-interlude-skip" onClick={onSkip}>
      {variant === "success" ? "Return to terminal" : "Skip intro"} <ArrowRight size={15} aria-hidden="true" />
    </button>
    {nextDepartment && <DepartmentLink ref={next} department={nextDepartment} className="cin-radio-next" />}
  </div>, document.body);
}
