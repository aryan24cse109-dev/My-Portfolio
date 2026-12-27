"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { TechnologyLogo } from "@/components/technology-logo";
import { useEffectiveMotion } from "@/components/motion";
import { TextEffect } from "@/components/motion-primitives/text-effect";

const sectors = [
  { title: "Frontend", skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Vite"], x: 500, y: 85 },
  { title: "Backend", skills: ["Node.js", "Express", "FastAPI", "Python", "REST APIs"], x: 790, y: 172 },
  { title: "Database", skills: ["PostgreSQL", "Prisma", "PostGIS", "DynamoDB"], x: 790, y: 352 },
  { title: "AI Systems", skills: ["OCR", "Computer Vision", "Document Intelligence", "Image Preprocessing", "AI Workflow Integration"], x: 500, y: 456,
    note: "Agentic AI exploration · goal-oriented agents, tools, and coordinated workflows." },
  { title: "Cloud", skills: ["AWS", "Docker", "Vercel", "Render"], x: 210, y: 352,
    note: "AWS · Amplify, Lambda, API Gateway, S3, EventBridge." },
  { title: "Dev Tools", skills: ["Git", "GitHub", "WSL", "Linux CLI", "GitHub Actions"], x: 210, y: 172 },
];
const dischargePaths = [
  "M500 270 C500 226 500 153 500 85",
  "M500 270 C533 209 569 111 635 112 Q717 114 790 172",
  "M500 270 C548 246 663 156 740 223 Q785 268 790 352",
  "M500 270 C565 220 638 267 644 330 Q646 421 500 456",
  "M500 270 C579 258 604 329 539 384 Q425 475 210 352",
  "M500 270 C551 324 455 414 330 341 Q235 294 210 172",
];
const fusionTime = 8.86;
const reactorCenter = { x: 500, y: 270 };
type Timeline = ReturnType<(typeof import("gsap"))["gsap"]["timeline"]>;


export function SkillsOrbit() {
  const reduced = useEffectiveMotion();
  const host = useRef<HTMLDivElement>(null);
  const review = useRef<HTMLDialogElement>(null);
  const reviewTrigger = useRef<HTMLButtonElement>(null);
  const timeline = useRef<Timeline>(null);
  const skipped = useRef(false);
  const [revealed, setRevealed] = useState(0);
  const [mode, setMode] = useState<"charge" | "discharge" | "dissolve" | "converge" | "complete">("charge");
  const [paused, setPaused] = useState(false);
  const [playback, setPlayback] = useState(0);

  function skip() {
    skipped.current = true;
    timeline.current?.pause();
    setMode("complete");
    setPaused(false);
    reviewTrigger.current?.focus({ preventScroll: true });
  }

  function togglePause() {
    const next = !paused;
    setPaused(next);
    timeline.current?.paused(next || document.hidden);
  }

  useEffect(() => {
    const node = host.current;
    if (!node || reduced || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMode("complete");
      return;
    }
    skipped.current = false;
    let disposed = false;
    let revert: (() => void) | undefined;
    setRevealed(0);
    setMode("charge");
    setPaused(false);
    const onVisibility = () => timeline.current?.paused(document.hidden || node.dataset.paused === "true");
    document.addEventListener("visibilitychange", onVisibility);

    void import("gsap").then(({ gsap }) => {
      if (disposed || skipped.current) return;
      const anchor = node.querySelector(".cin-reactor-core");
      if (!anchor) return;
      const context = gsap.context(() => {
        const sequence = gsap.timeline({ paused: document.hidden || node.dataset.paused === "true" });
        timeline.current = sequence;
        sequence.fromTo(".cin-reactor-core", { scale: .55, opacity: .18 }, { scale: 1, opacity: 1, duration: 1.04 });
        sequence.call(() => setMode("discharge"), [], 1.18);

        node.querySelectorAll<SVGGElement>(".cin-discharge-route").forEach((route, index) => {
          const line = route.querySelector<SVGPathElement>("path");
          const head = route.querySelector("circle");
          if (!line || !head) return;
          const distance = { progress: 0 };
          const length = line.getTotalLength();
          const start = 1.2 + .92 * index;
          const duration = .75;
          sequence.set(head, { opacity: 1 }, start);
          sequence.to(line, { strokeDashoffset: 0, duration, ease: "none" }, start);
          sequence.to(distance, {
            progress: 1, duration, ease: "none",
            onUpdate: () => {
              const point = line.getPointAtLength(length * distance.progress);
              head.setAttribute("cx", String(point.x));
              head.setAttribute("cy", String(point.y));
            },
          }, start);
          sequence.set(head, { opacity: 0 }, start + duration);
          sequence.call(() => setRevealed(index + 1), [], start + duration);
        });

        sequence.call(() => setMode("dissolve"), [], 6.82);
        sequence.to(".cin-reactor-core", { scale: .63, filter: "blur(9px)", opacity: 0, duration: .54 }, 6.85);
        sequence.to(".cin-discharge-route", { opacity: 0, duration: .28 }, 7.07);
        sequence.call(() => setMode("converge"), [], 7.58);
        const getDelta = (division: Element) => {
          const target = anchor.getBoundingClientRect();
          const origin = division.getBoundingClientRect();
          return {
            x: target.left + target.width / 2 - (origin.left + origin.width * .5),
            y: target.top + target.height / 2 - (origin.top + origin.height * .5),
          };
        };
        sequence.to(".cin-energy-division", {
          x: (_, division: Element) => getDelta(division).x,
          y: (_, division: Element) => getDelta(division).y,
          scale: .12, opacity: 0, filter: "blur(4px)", ease: "power2.in", duration: 1.17,
        }, 7.61);
        sequence.to(".cin-fusion-trails path", { strokeDashoffset: -1, duration: 1.17, ease: "power2.in" }, 7.61);
        sequence.call(() => setMode("complete"), [], fusionTime);
      }, node);
      revert = () => context.revert();
    }).catch(() => { if (!disposed) setMode("complete"); });

    return () => {
      disposed = true;
      document.removeEventListener("visibilitychange", onVisibility);
      revert?.();
      timeline.current = null;
    };
  }, [playback, reduced]);

  return <div ref={host} className="cin-reactor" data-mode={mode} data-paused={paused} aria-label="Engineering capabilities">
    <svg className="cin-reactor-paths" viewBox="0 0 1000 540" preserveAspectRatio="none" aria-hidden="true">
      {sectors.map(({ title, x, y }, index) => <g key={title} className="cin-discharge-route" data-lit={index < revealed}>
        <path className="cin-ray-progress" pathLength="1" strokeDashoffset="1" d={dischargePaths[index]} />
        <circle className="cin-ray-head" cx={x} cy={y} r="5" />
      </g>)}
      <g className="cin-fusion-trails">
        {sectors.map(({ title, x, y }) => <path key={title} pathLength="1" d={`M${x} ${y} Q${x} ${reactorCenter.y} ${reactorCenter.x} ${reactorCenter.y}`} />)}
      </g>
    </svg>
    <div className="cin-reactor-core" aria-hidden="true">
      <svg viewBox="0 0 250 250">
        <g fill="none" stroke="currentColor">
          <circle cx="125" cy="125" r="118" strokeDasharray="2 8" opacity=".48" />
          <circle className="cin-core-orbit" cx="125" cy="125" r="104" strokeWidth="2" strokeDasharray="85 12 4 13 25 80" />
          <circle className="cin-core-reverse" cx="125" cy="125" r="88" strokeDasharray="12 7 37 11" />
          <circle cx="125" cy="125" r="69" opacity=".48" />
          <path d="M125 4V19M125 231V246M4 125H19M231 125H246" strokeWidth="2" />
          <path className="cin-core-orbit" d="M39 125Q125 25 211 125T39 125" opacity=".55" />
        </g>
      </svg>
      <div className="cin-core-label">{(mode === "discharge" || mode === "dissolve") && <TextEffect as="strong">ARSENAL</TextEffect>}</div>
    </div>
    {sectors.map(({ title, skills, note }, index) =>
      <section className={"cin-energy-division cin-sector-" + index} key={title} data-pending={index >= revealed} aria-hidden="true">
        {index < revealed && <>
          <span className="cin-formation" />
          <TextEffect as="h3" per="word">{title.toUpperCase()}</TextEffect>
          <ul>{skills.map((skill) => <li key={skill}><TechnologyLogo name={skill} /><span>{skill}</span></li>)}</ul>
          {note && <p>{note}</p>}
        </>}
      </section>)}
    {mode === "complete" && <section className="cin-fusion-display" aria-label="System engineering">
      <div className="cin-fusion-flare" aria-hidden="true" />
      <svg className="cin-fusion-rings" viewBox="0 0 640 250" aria-hidden="true">
        <g fill="none" stroke="currentColor">
          <ellipse cx="320" cy="125" rx="311" ry="113" strokeDasharray="3 10" opacity=".37" />
          <ellipse cx="320" cy="125" rx="283" ry="94" strokeDasharray="110 18 4 15 29 10" opacity=".63" />
          <path d="M26 125h32m524 0h32M320 14v20m0 182v20" />
          <path d="M111 78Q188 25 280 53M360 197q92 28 169-25" opacity=".64" />
        </g>
      </svg>
      <p className="cin-kicker">Capabilities integrated</p>
      <TextEffect as="h2">SYSTEM ENGINEERING</TextEffect>
    </section>}
    <noscript><div className="cin-static-records">{sectors.map(({ title, skills, note }) =>
      <section key={title}><h3>{title}</h3><p>{skills.join(", ")}</p>{note && <p>{note}</p>}</section>)}</div></noscript>
    <dialog ref={review} className="cin-division-review" aria-labelledby="division-review-heading">
      <header><h2 id="division-review-heading">Engineering divisions</h2>
        <form method="dialog"><button type="submit">Close</button></form></header>
      <div>{sectors.map(({ title, skills, note }) => <section key={title}>
        <h3>{title}</h3>
        <ul>{skills.map((skill) => <li key={skill}><TechnologyLogo name={skill} />{skill === "Prisma" ? "Prisma ORM" : skill === "Express" ? "Express.js" : skill}</li>)}</ul>
        {note && <p>{note}</p>}
      </section>)}</div>
    </dialog>
    <div className="cin-sequence-controls cin-icon-controls">
      {mode !== "complete" && <>
        <button aria-label="Skip energy sequence" title="Skip sequence" type="button" onClick={skip}><SkipForward size={16} /></button>
        <button aria-label={paused ? "Resume energy sequence" : "Pause energy sequence"} title={paused ? "Resume" : "Pause"} type="button"
          onClick={togglePause}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
      </>}
      <button disabled={reduced} type="button" aria-label="Replay energy sequence" title="Replay sequence"
        onClick={() => setPlayback((value) => value + 1)}><RotateCcw size={16} /></button>
      <button ref={reviewTrigger} type="button" className="cin-review-trigger" onClick={() => { if (mode !== "complete" && !paused) togglePause(); review.current?.showModal(); }}>Review divisions</button>
    </div>
  </div>;
}
