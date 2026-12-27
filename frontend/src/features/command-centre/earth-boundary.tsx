"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { DepartmentLink } from "@/components/ui/department-link";
import { departments } from "@/lib/routes";
import { Component, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Globe2, Pause, Play, RotateCcw } from "lucide-react";
import { useEffectiveMotion } from "@/components/motion";
import { SignalInterlude } from "@/components/motion/signal-interlude";
import type { EarthTarget } from "./earth-targets";

const EarthScene = dynamic(() => import("./earth-scene"), { ssr: false });
const dossier = departments[1];
const mapKey = "mission-control-flat-earth";
type Phase = "ready" | "warning" | "orbit";

class SceneGuard extends Component<{ onFailure: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function EarthBoundary({ operator, intelligence }: { operator: ReactNode; intelligence: ReactNode }) {
  const reduced = useEffectiveMotion();
  const [phase, setPhase] = useState<Phase>("ready");
  const [target, setTarget] = useState<EarthTarget>("rajasthan");
  const [revision, setRevision] = useState(0);
  const [paused, setPaused] = useState(false);
  const [flat, setFlat] = useState(false);
  const [visible, setVisible] = useState(false);
  const [visited, setVisited] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const slot = useRef<HTMLDivElement>(null);
  const earth = useRef<HTMLDivElement>(null);
  const reset = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);

  const settle = useCallback(() => {
    setPhase("ready");
    setTarget("rajasthan");
  }, []);
  const beginOrbit = useCallback(() => {
    setTarget("global");
    setPhase("orbit");
  }, []);
  const readyScene = useCallback(() => setReady(true), []);
  const failScene = useCallback(() => { setFailed(true); setReady(false); }, []);

  useLayoutEffect(() => {
    let storedReduced = false;
    try {
      setFlat(localStorage.getItem(mapKey) === "yes");
      storedReduced = localStorage.getItem("portfolio-motion-preference") === "reduced";
    } catch { /* Presentation still follows the system preference. */ }

    const systemMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let entered = false;
    function enter() {
      if (entered || document.hidden) return;
      entered = true;
      if (!systemMotion.matches && !storedReduced) setPhase("warning");
    }
    function restore(event: PageTransitionEvent) {
      if (!event.persisted) return;
      entered = false;
      settle();
      enter();
    }
    enter();
    window.addEventListener("pageshow", restore);
    document.addEventListener("visibilitychange", enter);
    return () => {
      window.removeEventListener("pageshow", restore);
      document.removeEventListener("visibilitychange", enter);
    };
  }, [settle]);

  useEffect(() => {

    const node = slot.current;
    if (!node) return;
    let intersecting = false;
    function visibility() {
      setVisible(intersecting && !document.hidden);
    }
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      if (intersecting) setVisited(true);
      visibility();
    }, { rootMargin: "60px" });
    observer.observe(node);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    if (reduced && phase !== "ready") { settle(); return; }
    if (phase !== "orbit") return;
    const source = earth.current;
    const destination = slot.current;
    if (!source || !destination) { settle(); return; }
    let disposed = false;
    let stop: (() => void) | undefined;
    const deadline = window.setTimeout(settle, 4200);
    function visibility() { if (document.hidden) settle(); }
    document.addEventListener("visibilitychange", visibility);
    void import("gsap").then(({ gsap }) => {
      if (disposed) return;
      const context = gsap.context(() => {
        const sequence = gsap.timeline({ onComplete: settle });
        sequence.set(source, { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 1 });
        sequence.to(source, {
          x: () => {
            const bounds = destination.getBoundingClientRect();
            const launch = source.getBoundingClientRect();
            return bounds.left + bounds.width / 2 - (launch.left + launch.width / 2);
          },
          y: () => {
            const bounds = destination.getBoundingClientRect();
            const launch = source.getBoundingClientRect();
            return bounds.top + bounds.height / 2 - (launch.top + launch.height / 2);
          },
          scale: () => destination.clientHeight / source.offsetHeight,
          duration: .76, ease: "power3.inOut",
        }, 1.24);
        sequence.call(() => setTarget("india"), [], 2.04);
        sequence.call(() => setTarget("rajasthan"), [], 2.7);
        sequence.call(() => {}, [], 3.44);
      }, source);
      stop = () => context.revert();
    }).catch(settle);
    return () => {
      disposed = true;
      clearTimeout(deadline);
      stop?.();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [phase, reduced, settle]);

  useEffect(() => {
    if (phase === "ready" && restoreFocus.current) {
      restoreFocus.current = false;
      reset.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  function toggleMap() {
    const next = !(flat || failed);
    setFlat(next);
    setFailed(false);
    setReady(false);
    try { localStorage.setItem(mapKey, next ? "yes" : "no"); } catch { /* The setting works for this visit. */ }
  }

  return <>
    <div className="cin-command-layout" data-phase={phase} data-earth-paused={reduced || paused}>
      <div className="cin-command-id" inert={phase !== "ready"}>{operator}</div>
      <section className="cin-earth" aria-label="Holographic Earth">
        <div className="cin-earth-slot" ref={slot}>
          <div className="cin-earth-stage" ref={earth}>
            {!ready && <Image className="cin-earth-fallback" src={"/images/geography/earth-" + target + ".svg"}
              alt="" width={360} height={360} unoptimized />}
            {visited && !flat && !failed && <div className="cin-earth-canvas" aria-hidden="true" data-ready={ready}>
              <SceneGuard onFailure={failScene}>
                <EarthScene target={target} revision={revision} active={visible || phase === "orbit"}
                  paused={reduced || paused} interactive={phase === "ready" || phase === "orbit"} onReady={readyScene} onFailure={failScene} />
              </SceneGuard>
            </div>}
            <div className="cin-earth-sight" aria-hidden="true" />
            {phase === "orbit" && target !== "global" && <span className="cin-earth-orbit-label">{target === "india" ? "India" : "Rajasthan, India"}</span>}
          </div>
        </div>
        <div className="cin-earth-caption" inert={phase !== "ready"}>
          <div><p className="cin-kicker">Geographic focus</p><h2>Rajasthan, India</h2></div>
          <div className="cin-icon-controls">
            <button ref={reset} type="button" onClick={() => { setTarget("rajasthan"); setRevision((value) => value + 1); }}
              aria-label="Reset Earth view" title="Reset Earth view"><RotateCcw size={17} /></button>
            <button type="button" aria-pressed={paused} disabled={reduced} onClick={() => setPaused(!paused)}
              aria-label={paused ? "Resume Earth motion" : "Pause Earth motion"} title={paused ? "Resume motion" : "Pause motion"}>
              {paused ? <Play size={17} /> : <Pause size={17} />}
            </button>
            <button type="button" aria-pressed={flat || failed} onClick={toggleMap}
              aria-label={flat || failed ? "Enable 3D Earth" : "Use 2D Earth map"} title={flat || failed ? "Enable 3D" : "Use 2D map"}>
              <Globe2 size={17} />
            </button>
          </div>
        </div>
      </section>
      <div className="cin-command-intel" inert={phase !== "ready"}>{intelligence}</div>
    </div>
    {phase === "warning" && <SignalInterlude title="DOSSIER DETECTED" subtitle="ENGINEERING INTELLIGENCE DIVISION" onDone={beginOrbit} next={dossier} />}
    {phase === "orbit" && createPortal(<>
      <div className="cin-orbit-shade" aria-hidden="true" />
      <DepartmentLink department={dossier} className="cin-orbit-next" />
      <button className="cin-orbit-skip" type="button" onClick={() => { restoreFocus.current = true; settle(); }}>Skip Earth sequence</button>
    </>, document.body)}
  </>;
}
