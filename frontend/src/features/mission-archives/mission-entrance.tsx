"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PlaybackControls, ReplayIcon, WarRoom, useRecordPlayback } from "@/components/war-room";
import { missionPath, routes } from "@/lib/routes";
import type { MissionArchiveRecord } from "./mission-archive";

const evidenceSizes = "(max-width: 700px) calc(100vw - 66px), (min-width: 801px) and (max-height: 800px) 30vw, (max-width: 1000px) 47vw, (max-width: 1500px) 40vw, 610px";

function plainClick(event: MouseEvent<HTMLAnchorElement>) {
  return !event.defaultPrevented && event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

export function MissionEntrance({ records }: { records: MissionArchiveRecord[] }) {
  const pathname = usePathname();
  const current = Math.max(0, records.findIndex(({ slug }) => missionPath(slug) === pathname));
  const [initial] = useState(current);
  const [requested, setRequested] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const active = requested ?? preview ?? current;
  const mission = records[active];
  const [settled, setSettled] = useState<ReadonlySet<string>>(() => new Set());

  function settleEvidence() {
    const source = mission.evidence;
    if (source) setSettled((previous) => previous.has(source) ? previous : new Set([...previous, source]));
  }

  const playback = useRecordPlayback({
    active, count: records.length, ready: !mission.evidence || settled.has(mission.evidence),
    autoStart: pathname === routes.missions,
    advance: setPreview,
  });

  useEffect(() => {
    if (requested === current) setRequested(null);
  }, [requested, current]);

  function select(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (!plainClick(event)) return;
    playback.pause();
    setPreview(null);
    setRequested(index);
  }

  const { pause } = playback;
  useEffect(() => {
    function restoreSelection() {
      pause();
      setRequested(null);
      setPreview(null);
    }
    window.addEventListener("popstate", restoreSelection);
    return () => window.removeEventListener("popstate", restoreSelection);
  }, [pause]);

  const previous = active > 0 ? active - 1 : null;
  const next = active + 1 < records.length ? active + 1 : null;

  return <WarRoom view="missions" record={mission.slug + ":" + playback.revision}
    entering={pathname === routes.missions && active === 0} phase={playback.phase}
    onInteraction={playback.interact} onFinish={playback.finish}
    index={<nav className="war-index" aria-label="Mission records">
      {records.map((entry, index) => <Link key={entry.slug} href={missionPath(entry.slug)} scroll={false}
        aria-current={index === active ? (index === current ? "page" : "true") : undefined}
        onClick={(event) => select(event, index)}>
        <span className="war-record-id">{entry.id}</span><span>{entry.title}</span>
      </Link>)}
    </nav>}
    controls={<PlaybackControls label="Mission sequence" playing={playback.playing}
      unavailable={playback.reduced || next === null} onToggle={playback.toggle}
      previous={previous === null ? <button type="button" aria-label="Previous mission" disabled><ChevronLeft size={19} aria-hidden="true" /></button> :
        <Link href={missionPath(records[previous].slug)} scroll={false} aria-label="Previous mission"
          onClick={(event) => select(event, previous)}><ChevronLeft size={19} aria-hidden="true" /></Link>}
      next={next === null ? <button type="button" aria-label="Next mission" disabled><ChevronRight size={19} aria-hidden="true" /></button> :
        <Link href={missionPath(records[next].slug)} scroll={false} aria-label="Next mission"
          onClick={(event) => select(event, next)}><ChevronRight size={19} aria-hidden="true" /></Link>}
      replay={<Link href={routes.missions} scroll={false} aria-label="Replay mission sequence"
        onClick={(event) => {
          if (!plainClick(event)) return;
          setRequested(null);
          playback.replay();
        }}><ReplayIcon /></Link>}
    />}>
    <article aria-labelledby="mission-title">
      <header className="war-record-heading">
        <p className="war-record-id">{mission.id}</p>
        <h2 id="mission-title">{mission.title}</h2>
        <p>{mission.summary}</p>
      </header>
      <div className="war-mission-content">
        <figure className="war-evidence">
          <figcaption>Visual evidence</figcaption>
          {mission.evidence ? <a href={mission.evidence} target="_blank" rel="noreferrer"
            aria-label={"Open full-size evidence for " + mission.title} style={{ aspectRatio: mission.coverRatio }}>
            <Image src={mission.evidence} alt={mission.alt} fill sizes={evidenceSizes}
              priority={active === initial} loading={active === initial ? undefined : "eager"}
              onLoad={settleEvidence} onError={settleEvidence} />
            <ArrowUpRight size={15} aria-hidden="true" />
          </a> : <p>Visual evidence unavailable.</p>}
        </figure>
        <div className="war-mission-notes">
          <h3>Mission brief</h3>
          <p className="war-copy">{mission.brief}</p>
          <div className="war-record-links">
            {mission.repository && <a href={mission.repository} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={15} aria-hidden="true" /></a>}
            {mission.live && <a href={mission.live} target="_blank" rel="noreferrer">Live deployment <ArrowUpRight size={15} aria-hidden="true" /></a>}
          </div>
        </div>
        <section className="war-infrastructure" aria-label="Technical infrastructure">
          <h3>Technical infrastructure</h3>
          <ul>{mission.infrastructure.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </section>
      </div>
    </article>
  </WarRoom>;
}
