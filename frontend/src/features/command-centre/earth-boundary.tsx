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
type Phase = "ready" | "warning" | "orbit" | "transmit";

type Activation = "pending" | "operator" | "operator-ready" | "github" | "complete";

function SignalLane() {
  return <g className="cin-signal-lane">
    <path className="cin-signal-trace" pathLength="1" />
    <g className="cin-signal-packet">
      <path d="M-48 0H-3 M-35-5H-15 M-35 5H-15" className="cin-signal-tail" />
      <path d="M-22-10Q-9 0-22 10 M-14-13Q3 0-14 13" className="cin-signal-front" />
      <circle r="3" fill="currentColor" />
    </g>
  </g>;
}

function traceSignal(layer: SVGSVGElement, earth: HTMLElement, panel: HTMLElement, index: number) {
  const frame = layer.getBoundingClientRect();
  const globe = earth.getBoundingClientRect();
  const receiver = panel.getBoundingClientRect();
  const x = globe.left + globe.width / 2 - frame.left;
  const y = globe.top + globe.height / 2 - frame.top;
  const stacked = receiver.top >= globe.bottom;
  const direction = index === 0 ? -1 : 1;
  const endX = (stacked ? receiver.left + receiver.width * (index === 0 ? .12 : .88)
    : index === 0 ? receiver.right : receiver.left) - frame.left;
  const endY = (stacked ? receiver.top : receiver.top + receiver.height * .33) - frame.top;
  const elbow = stacked ? x + direction * globe.width * .48 : (x + endX) / 2;
  return "M" + x + " " + y + " C" + elbow + " " + y + " " + elbow + " " + endY + " " + endX + " " + endY;
}

class SceneGuard extends Component<{ onFailure: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function EarthBoundary({ operator, intelligence }: { operator: ReactNode; intelligence: ReactNode }) {
  const reduced = useEffectiveMotion();
  const [phase, setPhase] = useState<Phase>("ready");
  const [activation, setActivation] = useState<Activation>("pending");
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
  const shade = useRef<HTMLDivElement>(null);
  const signal = useRef<SVGSVGElement>(null);
  const identityPanel = useRef<HTMLDivElement>(null);
  const intelligencePanel = useRef<HTMLDivElement>(null);
  const running = phase === "orbit" || phase === "transmit";
  const identityOpen = phase === "ready" || activation !== "pending";
  const identityReady = phase === "ready" || (activation !== "pending" && activation !== "operator");
  const intelligenceOpen = phase === "ready" || activation === "github" || activation === "complete";
  const intelligenceReady = phase === "ready" || activation === "complete";
  const reset = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);

  const settle = useCallback(() => {
    setPhase("ready");
    setTarget("rajasthan");
  }, []);
  const beginOrbit = useCallback(() => {
    setActivation("pending");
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
    if (reduced) { settle(); return; }
    if (!running) return;
    if (document.hidden) { settle(); return; }
    const source = earth.current;
    const destination = slot.current;
    const lanes = signal.current;
    const identity = identityPanel.current;
    const github = intelligencePanel.current;
    if (!source || !destination || !lanes || !identity || !github) { settle(); return; }
    let disposed = false;
    let stop: (() => void) | undefined;
    function visibility() { if (document.hidden) settle(); }
    document.addEventListener("visibilitychange", visibility);
    void import("gsap").then(({ gsap }) => {
      if (disposed) return;
      const routeTo = (panel: HTMLElement, index: number) => traceSignal(lanes, destination, panel, index);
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
        if (shade.current) sequence.to(shade.current, { opacity: .08, duration: .28 }, 3.08);
        sequence.call(() => setPhase("transmit"), [], 3.36);
        sequence.set(source, { clearProps: "transform" }, 3.36);

        function transmit(panel: HTMLDivElement, lane: Element, index: number, launch: number) {
          const track = lane.querySelector<SVGPathElement>(".cin-signal-trace");
          const packet = lane.querySelector(".cin-signal-packet");
          if (!track || !packet) return;
          const progress = { distance: 0 };
          const duration = .64;
          const impact = launch + duration;
          const pieces = Array.from(panel.querySelectorAll<HTMLElement>("[data-command-reveal]"));
          const portrait = index === 0 ? pieces.shift() : undefined;
          const firstPiece = index === 0 ? impact + .4 : impact;
          const revealDone = firstPiece + .38 + Math.max(0, pieces.length - 1) * .22;
          let length = 0;

          function positionPacket() {
            if (!track || !packet || !length) return;
            const distance = progress.distance * length;
            const point = track.getPointAtLength(distance);
            const before = track.getPointAtLength(Math.max(0, distance - 2));
            const after = track.getPointAtLength(Math.min(length, distance + 2));
            const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
            packet.setAttribute("transform", "translate(" + point.x + " " + point.y + ") rotate(" + angle + ")");
          }

          sequence.set([...pieces, ...(portrait ? [portrait] : [])], { autoAlpha: 0 }, 0);
          sequence.call(() => {
            track.setAttribute("d", routeTo(panel, index));
            length = track.getTotalLength();
            positionPacket();
          }, [], launch);
          sequence.to(lane, { opacity: 1, duration: .09 }, launch);
          sequence.to(progress, { distance: 1, duration, ease: "power1.inOut", onUpdate: positionPacket }, launch);
          sequence.call(() => setActivation(index === 0 ? "operator" : "github"), [], impact);
          sequence.to(lane, { opacity: 0, duration: .2 }, impact);
          if (portrait) {
            sequence.fromTo(portrait, { clipPath: "inset(0 0 100% 0)" }, {
              autoAlpha: 1, clipPath: "inset(0 0 0% 0)", duration: .4, ease: "power2.out", immediateRender: false,
            }, impact);
          }
          pieces.forEach((piece, step) => {
            sequence.fromTo(piece, { y: 7 }, {
              autoAlpha: 1, y: 0, duration: .38, ease: "power2.out", immediateRender: false,
            }, firstPiece + step * .22);
          });
          sequence.call(() => setActivation(index === 0 ? "operator-ready" : "complete"), [], revealDone);
        }

        transmit(identity, lanes.children[0], 0, 3.44);
        transmit(github, lanes.children[1], 1, sequence.duration());
      }, lanes);
      stop = () => context.revert();
    }).catch(() => { if (!disposed) settle(); });
    return () => {
      disposed = true;
      stop?.();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [running, reduced, settle]);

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
    <div className="cin-command-layout" data-phase={phase} data-activation={activation} data-earth-paused={reduced || paused}>
      <div ref={identityPanel} className="cin-command-id" data-open={identityOpen} inert={!identityReady}>{operator}</div>
      <section className="cin-earth" aria-label="Holographic Earth">
        <div className="cin-earth-slot" ref={slot}>
          <div className="cin-earth-stage" ref={earth}>
            {!ready && <Image className="cin-earth-fallback" src={"/images/geography/earth-" + target + ".svg"}
              alt="" width={360} height={360} unoptimized />}
            {visited && !flat && !failed && <div className="cin-earth-canvas" aria-hidden="true" data-ready={ready}>
              <SceneGuard onFailure={failScene}>
                <EarthScene target={target} revision={revision} active={visible || phase === "orbit"}
                  paused={reduced || paused} interactive={phase === "ready" || (phase === "orbit" && target === "global")} onReady={readyScene} onFailure={failScene} />
              </SceneGuard>
            </div>}
            <div className="cin-earth-sight" aria-hidden="true" />
            {phase === "orbit" && target !== "global" && <span className="cin-earth-orbit-label">{target === "india" ? "India" : "Rajasthan, India"}</span>}
          </div>
        </div>
        <div className="cin-earth-caption" inert={phase !== "ready"}>
          <h2>Rajasthan, India</h2>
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
      <div ref={intelligencePanel} className="cin-command-intel" data-open={intelligenceOpen} inert={!intelligenceReady}>{intelligence}</div>
      <svg className="cin-command-signals" ref={signal} aria-hidden="true">
        <SignalLane />
        <SignalLane />
      </svg>
    </div>
    {phase === "warning" && <SignalInterlude title="DOSSIER DETECTED" subtitle="ENGINEERING INTELLIGENCE DIVISION" onDone={beginOrbit} next={dossier} />}
    {phase === "orbit" && createPortal(<>
      <div ref={shade} className="cin-orbit-shade" aria-hidden="true" />
      <DepartmentLink department={dossier} className="cin-orbit-next" />
      <button className="cin-orbit-skip" type="button" onClick={() => { restoreFocus.current = true; settle(); }}>Skip Earth sequence</button>
    </>, document.body)}
  </>;
}
