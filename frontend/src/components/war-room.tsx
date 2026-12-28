"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type AnimationEvent, type ReactNode } from "react";
import { useEffectiveMotion } from "@/components/motion";
import "@/app/war-room.css";

const RECORD_READING_MS = 2000;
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
  const [revision, setRevision] = useState(0);
  const [progress, setProgress] = useState<{ record: number; phase: Exclude<Phase, "initialize" | "await-evidence">; signalled?: boolean }>(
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
    if (!playing || phase !== "hold") return;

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
  }, [active, phase, playing, revision]);

  const pause = useCallback(() => {
    stopClock.current();
    setArmed(false);
    setProgress((state) => state.phase === "dismiss" ? { ...state, phase: "hold" } : state);
  }, []);

  function replay() {
    stopClock.current();
    advance(0);
    setProgress({ record: 0, phase: "retrieve" });
    setRevision((value) => value + 1);
    setArmed(!reduced);
  }

  function finish(event: AnimationEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (phase === "retrieve" && ["war-materialize", "war-operation-materialize"].includes(event.animationName)) {
      remaining.current = { record: active, revision, ms: RECORD_READING_MS };
      setProgress({ record: active, phase: "hold" });
    }
    if (phase === "dismiss" && ["war-dismiss", "war-operation-dismiss"].includes(event.animationName)) {
      if (playing && !document.hidden) {
        advance(active + 1);
        setProgress({ record: active + 1, phase: "retrieve", signalled: true });
      } else {
        setProgress({ record: active, phase: "hold" });
      }
    }
  }

  return {
    playing, reduced, revision, phase, replay, pause, finish,
    gesture: phase === "dismiss" || (phase === "retrieve" && !(progress.record === active && progress.signalled)),
    toggle: () => { if (playing) pause(); else setArmed(true); },
  };
}

function SeatedOperator() {
  const suit = useId();
  return <svg className="war-operator war-seated" viewBox="0 0 300 340" aria-hidden="true">
    <defs><linearGradient id={suit} x2="90%" y2="100%">
      <stop stopColor="#304652" /><stop offset="1" stopColor="#101b24" />
    </linearGradient></defs>
    <path d="M29 311H265" fill="none" stroke="#263d48" />
    <path d="m45 221 177-39 53 25-179 51z" fill="#182d37" stroke="#50717a" />
    <path d="m96 258 179-51v10L96 268l-51-35v-12m185 8v73m-156-50v57" fill="#0b171f" stroke="#39515e" />
    <path d="m166 219 58-15 19 7-62 17z" fill="#416865" stroke="#87b5af" />
    <path d="m173 220 54-14m-46 18 47-12m-34 6 6 2m5-6 5 2" fill="none" stroke="#96c2b8" strokeWidth=".8" />
    <path d="m160 143 70-17 8 52-71 19z" fill="#12282e" stroke="#527b82" />
    <path d="m168 152 53-13m-51 20 32-8m-31 14 48-12m-46 25 23-6m1 13 2 12m-15 4 39-10" fill="none" stroke="#659a96" opacity=".7" />
    <path d="M131 238q25-3 48 8l-7 42-9 18h-22l9-44-31 1z" fill="#15252e" stroke="#36515e" />
    <path d="m142 301 21-3 20 8v5h-44z" fill="#0b151e" stroke="#30444f" />
    <path d="M93 126q18-8 39-1l12 24-13 12-35-17z" fill="#354c51" stroke="#5e7779" />
    <path d="M89 108q-4-14 7-23 8-8 26-5 22 4 23 19l-4 16-8 5-4 13-21 2-9-12-8-2z" fill="#2b4147" stroke="#698487" />
    <path d="M91 114q-10-11-3-23 10-15 31-12 17 1 24 12l-6 9-14-1-9 17-12 6-5-14z" fill="#101a22" />
    <path d="M100 141q18 13 31-1l22 12 9 22-18 42 6 37q-30 18-68 3l-9-40-3-39q2-24 30-36z" fill={ "url(#" + suit + ")" } stroke="#516c79" />
    <path d="m89 153 25 17 30-10m-30 10 3 29-5 28m-35-49 12 30m54-20-9 26" fill="none" stroke="#597482" opacity=".66" />
    <path d="M78 160q-13 7-15 28l19 34 17-8-13-23 7-22" fill="#223641" stroke="#536e79" />
    <g className="war-seated-arm">
      <path d="M146 156q8-5 15 3l13 22 31-18 10 10-37 27q-8 6-15-2l-24-26" fill={ "url(#" + suit + ")" } stroke="#537581" />
      <path d="m205 163 12-12 13-3 3 4-11 5 9 1-1 4-10 4-5 7z" fill="#5c787a" stroke="#9ab9b2" />
      <path d="m165 182 8 11m20-24 8 13" fill="none" stroke="#799897" opacity=".5" />
    </g>
    <path d="M59 209q29 11 65 10l12 39q-12 19-64 16l-13-12z" fill="#111e28" stroke="#617984" />
    <path d="M61 216q31 13 60 10m-46 42 46-11m-19 18v28m-25 8 25-8 24 8" fill="none" stroke="#4f6976" />
    <g className="war-gesture-signal">
      <path pathLength="1" d="M230 150q22-8 39-29l29-22" />
      <circle cx="230" cy="150" r="7" />
    </g>
  </svg>;
}

function IntelligenceOfficer() {
  const coat = useId();
  return <svg className="war-operator war-officer" viewBox="0 0 300 340" aria-hidden="true">
    <defs><linearGradient id={coat} x2="100%" y2="78%">
      <stop stopColor="#263d4c" /><stop offset="1" stopColor="#101b28" />
    </linearGradient></defs>
    <path d="M40 307h241m-214 8h187" fill="none" stroke="#304551" />
    <path d="m130 237 91 1 14 67h-47l-16-47-11 47h-47z" fill="#101c27" stroke="#38515f" />
    <path d="m154 93 42-1 5 33-24 20-29-15z" fill="#3d535a" stroke="#69878b" />
    <path d="M157 114q19 18 35-1l12 10 33 18-11 63 1 54-49 10-58-12 6-65-13-43z" fill={ "url(#" + coat + ")" } stroke="#577482" />
    <path d="m149 121 25 24-16 18-19-32m61-11-24 25 17 17 24-30m-41 28-3 96m36-34 14 4m-86-7 19-4" fill="none" stroke="#597985" />
    <path d="M151 61q2-18 24-20 23-2 31 17l-2 25-6 18-13 12-15-2-15-14-7-19z" fill="#5b7279" stroke="#87a19f" />
    <path d="M148 76q-7-28 12-36 18-8 36 2l10 14-2 16-8-16q-14 8-37 6l-5 17z" fill="#13202b" stroke="#536c74" />
    <path d="m159 76 11-2m13 0 12 2m-19 1-4 14 6 2m-10 6 7 2 9-2" fill="none" stroke="#263c47" strokeLinecap="round" />
    <path d="m163 80 4 1m20 0 4-1m-32 10 4 8" fill="none" stroke="#98b4ad" strokeLinecap="round" />
    <path d="M221 135q20 5 22 22l2 43q-2 14-15 17l-71 7-3-17 57-19-3-31" fill={ "url(#" + coat + ")" } stroke="#587684" />
    <path d="m171 205-19-2-12 8 1 11 20 5 12-6z" fill="#536e74" stroke="#8baaa5" />
    <path d="m70 167 87 12 14 46-88-10z" fill="#0a151f" stroke="#91b7b7" strokeWidth="1.4" />
    <path d="m77 172 75 11 10 35-74-9z" fill="#24434d" stroke="#5b8e93" />
    <path d="m90 182 30 4m-28 4 52 7m-47 2 22 3" fill="none" stroke="#9dd6cd" opacity=".66" />
    <g className="war-stylus-arm">
      <path d="M124 140q-15 4-18 19l-2 20q3 9 13 6l27-11-4-11-15 3 9-14" fill={ "url(#" + coat + ")" } stroke="#587684" />
      <path d="m140 163 10-7 9 2 4 7-4 5-14 4z" fill="#5f7b7d" stroke="#96b1a9" />
      <path d="m163 155-24 27" fill="none" stroke="#bfdfde" strokeWidth="2" strokeLinecap="round" />
    </g>
    <g className="war-gesture-signal">
      <path pathLength="1" d="M139 182Q92 148 59 132L2 108" />
      <path pathLength="1" d="M139 182Q86 164 44 153L2 144" opacity=".48" />
      <circle cx="139" cy="182" r="8" />
    </g>
  </svg>;
}

export function WarRoom({ view, record, phase, gesture, onInteraction, onFinish, controls, index, children, entering }: {
  view: "missions" | "operations";
  record: string;
  phase: Phase;
  gesture: boolean;
  onInteraction: () => void;
  onFinish: (event: AnimationEvent<HTMLDivElement>) => void;
  controls: ReactNode;
  index: ReactNode;
  children: ReactNode;
  entering?: boolean;
}) {
  return <div className="war-room" data-view={view} data-phase={phase} data-gesture={gesture} data-entering={entering}>
    <div className="war-stage">
      <div className="war-set" aria-hidden="true">
        <div className="war-floor" />
        {view === "missions" ? <SeatedOperator /> : <IntelligenceOfficer />}
      </div>
      <div className="war-projection" onPointerDown={onInteraction} onWheel={onInteraction} onFocusCapture={onInteraction}>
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
