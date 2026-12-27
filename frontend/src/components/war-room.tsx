"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type AnimationEvent, type ReactNode } from "react";
import { useEffectiveMotion } from "@/components/motion";
import "@/app/war-room.css";

const RECORD_READING_MS = 6000;
type Phase = "initialize" | "retrieve" | "await-evidence" | "hold" | "dismiss";

export function useRecordPlayback({ active, count, ready = true, autoStart = true, advance }: {
  active: number;
  count: number;
  ready?: boolean;
  autoStart?: boolean;
  advance: (index: number) => void;
}) {
  const reduced = useEffectiveMotion();
  const [mounted, setMounted] = useState(false);
  const [armed, setArmed] = useState(autoStart);
  const [reading, setReading] = useState(false);
  const [revision, setRevision] = useState(0);
  const [progress, setProgress] = useState<{ record: number; phase: Exclude<Phase, "initialize" | "await-evidence"> }>(
    { record: active, phase: "retrieve" },
  );
  const remaining = useRef({ record: active, revision: 0, ms: RECORD_READING_MS });
  const stopClock = useRef<() => void>(() => {});

  const currentPhase = progress.record === active ? progress.phase : "retrieve";
  const phase: Phase = !mounted ? "initialize"
    : reduced ? "hold"
    : currentPhase === "hold" && !ready ? "await-evidence" : currentPhase;
  const playing = armed && !reduced && active < count - 1;

  // Start CSS playback only once React can observe its animation events.
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced) {
      setArmed(false);
      setProgress({ record: active, phase: "hold" });
    }
  }, [active, reduced]);

  useEffect(() => {
    if (!playing || reading || phase !== "hold") return;

    if (remaining.current.record !== active || remaining.current.revision !== revision) {
      remaining.current = { record: active, revision, ms: RECORD_READING_MS };
    }
    const budget = remaining.current;
    let start: number | undefined;
    let timer: number | undefined;

    function stop() {
      window.clearTimeout(timer);
      if (start !== undefined) budget.ms = Math.max(0, budget.ms - (performance.now() - start));
      start = undefined;
    }

    function synchronize() {
      stop();
      if (document.hidden) return;
      start = performance.now();
      timer = window.setTimeout(() => {
        if (document.hidden) { stop(); return; }
        start = undefined;
        budget.ms = 0;
        setProgress({ record: active, phase: "dismiss" });
      }, budget.ms);
    }

    stopClock.current = stop;
    synchronize();
    document.addEventListener("visibilitychange", synchronize);
    return () => {
      stop();
      stopClock.current = () => {};
      document.removeEventListener("visibilitychange", synchronize);
    };
  }, [active, phase, playing, reading, revision]);

  const interruptDismissal = useCallback(() => {
    stopClock.current();
    setProgress((state) => state.phase === "dismiss" ? { ...state, phase: "hold" } : state);
  }, []);

  const pause = useCallback(() => {
    interruptDismissal();
    setArmed(false);
  }, [interruptDismissal]);

  const interact = useCallback((engaged: boolean) => {
    if (engaged) interruptDismissal();
    setReading(engaged);
  }, [interruptDismissal]);

  function replay() {
    stopClock.current();
    advance(0);
    setProgress({ record: 0, phase: "retrieve" });
    setRevision((value) => value + 1);
    setArmed(!reduced);
  }

  function finish(event: AnimationEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (phase === "retrieve" && event.animationName === "war-materialize") {
      remaining.current = { record: active, revision, ms: RECORD_READING_MS };
      setProgress({ record: active, phase: "hold" });
    }
    if (phase === "dismiss" && event.animationName === "war-dismiss") {
      if (playing && !reading && !document.hidden) {
        advance(active + 1);
        setProgress({ record: active + 1, phase: "retrieve" });
      } else {
        setProgress({ record: active, phase: "hold" });
      }
    }
  }

  return {
    playing, reduced, revision, phase, interact, replay, pause, finish,
    toggle: () => { if (playing) pause(); else setArmed(true); },
  };
}

function Operator({ entering }: { entering: boolean }) {
  const id = useId();
  const suit = id + "-suit";
  const beam = id + "-beam";

  return <svg className="war-operator" data-entering={entering} viewBox="0 0 280 360" aria-hidden="true">
    <defs>
      <linearGradient id={suit} x1="10%" y1="5%" x2="90%" y2="70%">
        <stop stopColor="#21333e" />
        <stop offset=".5" stopColor="#12202b" />
        <stop offset="1" stopColor="#070e16" />
      </linearGradient>
      <linearGradient id={beam}>
        <stop stopColor="#e6fff8" />
        <stop offset=".46" stopColor="#73dcca" />
        <stop offset="1" stopColor="#77dacc" stopOpacity=".2" />
      </linearGradient>
    </defs>
    <path className="war-console" d="M20 231h187l62 25-69 12H18L3 252z" />
    <path className="war-console-edge" d="M18 268h182l69-12M200 268v29M18 268v29M31 238h66m103 0 36 16" />
    <path className="war-console-edge" d="M28 277h151m39-5 28-6" opacity=".45" />
    <ellipse cx="121" cy="339" rx="79" ry="10" fill="#03080e" opacity=".76" />
    <g className="war-operator-body">
      <path d="M85 251h71l2 53 8 34h-30l-13-50-10 2-14 48H71l8-40z" fill="#0a141d" stroke="#203943" />
      <path d="m71 334 28 1-1 10H59l2-7zm68 0 26 1 13 6v4h-38z" fill="#071019" />
      <path d="m94 133-22 14-9 36 9 53 15-2-3-51 10-31z" fill={`url(#${suit})`} stroke="#31505b" />
      <g className="war-operator-arm">
        <path d="m147 137 20 6 21 25 20-21 11 8-19 31-16 4-32-23z" fill={`url(#${suit})`} stroke="#3d656d" />
        <path d="m208 147 6-17 6-6 2 3-4 8 8-8 3 3-3 13-7 12z" fill="#496b70" stroke="#85b0ad" strokeWidth="1" />
        <path d="m203 151 11 9m-42 3 12 18" fill="none" stroke="#719b9f" opacity=".56" />
      </g>
      <path d="M105 118h29l3 10 19 11 4 39-9 37 10 43-41 10-39-10 7-43-7-39 10-32 18-15z" fill={`url(#${suit})`} stroke="#43636b" />
      <path d="M103 133q17 15 34 0m-44 46 25 6 33-7m-33 7v67m-33-21 17-9m52 9-15-8" fill="none" stroke="#54727b" opacity=".52" />
      <path d="M109 130v-20h22v20l-11 6z" fill="#29454d" />
      <path d="M101 86q4-17 20-18 18 0 24 16l-2 21-10 14-13 3-14-9-6-17z" fill="#15242e" stroke="#456770" />
      <path d="m101 95 2-16 9-10q17-5 28 8l4 12-8-7-9 6-14-4z" fill="#090f17" />
      <path d="m108 111 11 4 15-4m-29 30 14 8 19-9" fill="none" stroke="#82aea9" opacity=".48" />
    </g>
    <g className="war-gesture-signal">
      <path d="M220 124q20-15 36-9l22-12" fill="none" stroke={`url(#${beam})`} strokeWidth="1.6" pathLength="1" />
      <circle cx="220" cy="124" r="3" fill="#c8fff4" />
      <circle cx="220" cy="124" r="10" fill="none" stroke="#93d9d6" strokeWidth=".7" />
    </g>
  </svg>;
}

export function WarRoom({ view, record, entering, phase, onInteraction, onFinish, controls, index, children }: {
  view: "missions" | "operations";
  record: string;
  entering: boolean;
  phase: Phase;
  onInteraction: (reading: boolean) => void;
  onFinish: (event: AnimationEvent<HTMLDivElement>) => void;
  controls: ReactNode;
  index: ReactNode;
  children: ReactNode;
}) {
  const pressed = useRef(false);
  const focused = useRef(false);

  function releasePointer() {
    if (!pressed.current) return;
    pressed.current = false;
    onInteraction(focused.current);
  }

  return <div className="war-room" data-view={view} data-phase={phase}>
    <div className="war-stage">
      <div className="war-set" aria-hidden="true">
        <div className="war-floor" />
        <Operator key={record} entering={entering} />
      </div>
      <div className="war-projection"
        onPointerDown={() => { pressed.current = true; onInteraction(true); }}
        onPointerUp={releasePointer}
        onPointerCancel={releasePointer}
        onPointerLeave={releasePointer}
        onFocusCapture={() => { focused.current = true; onInteraction(true); }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) { focused.current = false; onInteraction(pressed.current); }
        }}>
        <div key={record} className="war-display" onAnimationEnd={onFinish}>{children}</div>
      </div>
    </div>
    <div className="war-control-deck">{controls}{index}</div>
  </div>;
}

export function PlaybackControls({ label, playing, unavailable, onToggle, replay, previous, next }: {
  label: string;
  playing: boolean;
  unavailable: boolean;
  onToggle: () => void;
  replay: ReactNode;
  previous: ReactNode;
  next: ReactNode;
}) {
  return <div className="war-playback" role="group" aria-label={label + " playback"}>
    {previous}
    <button type="button" disabled={unavailable} onClick={onToggle}
      aria-label={(playing ? "Pause " : "Play ") + label.toLowerCase()}>
      {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
    </button>
    {replay}
    {next}
  </div>;
}

export function ReplayIcon() {
  return <RotateCcw size={16} aria-hidden="true" />;
}
