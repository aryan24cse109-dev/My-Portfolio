"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { PlaybackControls, ReplayIcon, WarRoom, useRecordPlayback } from "@/components/war-room";
import { operations } from "@/data/operations";

function recordId(index: number) {
  return "OP-00" + (index + 1);
}

export function ExperienceList() {
  const [active, setActive] = useState(0);
  const operation = operations[active];
  const last = active + 1 === operations.length;
  const playback = useRecordPlayback({ active, count: operations.length, advance: setActive });

  function select(index: number) {
    playback.pause();
    setActive(index);
  }

  return <>
    <WarRoom view="operations" record={recordId(active) + ":" + playback.revision}
      entering={active === 0} phase={playback.phase} gesture={playback.gesture} onInteraction={playback.pause} onFinish={playback.finish}
      controls={<PlaybackControls label="Operation sequence" playing={playback.playing}
        unavailable={playback.reduced || last} onToggle={playback.toggle}
        previous={<button type="button" aria-label="Previous operation" disabled={active === 0}
          onClick={() => select(active - 1)}><ChevronLeft size={19} aria-hidden="true" /></button>}
        next={<button type="button" aria-label="Next operation" disabled={last}
          onClick={() => select(active + 1)}><ChevronRight size={19} aria-hidden="true" /></button>}
        replay={<button type="button" aria-label="Replay operation sequence" onClick={playback.replay}><ReplayIcon /></button>}
      />}
      index={<div className="war-index" role="group" aria-label="Operation records">
        {operations.map((entry, index) => <button type="button" key={entry.title} aria-pressed={index === active}
          aria-label={recordId(index) + ": " + entry.title} onClick={() => select(index)}>
          <span className="war-record-id">{recordId(index)}</span>
          <span>{entry.title}</span>
        </button>)}
      </div>}>
      <article aria-labelledby="operation-title">
        <header className="war-record-heading">
          <p className="war-record-id">{recordId(active)} <span> / </span> {operation.date}</p>
          <h2 id="operation-title">{operation.title}</h2>
        </header>
        <div className="war-operation-content">
          <dl className="war-operation-facts">
            {operation.project && <div><dt>Project</dt><dd>{operation.project}</dd></div>}
            {operation.team && <div><dt>Team</dt><dd>{operation.team}</dd></div>}
            <div><dt>Responsibility</dt><dd>{operation.role}</dd></div>
          </dl>
          <div className="war-operation-notes">
            <h3>Engineering contribution</h3>
            <p className="war-copy">{operation.brief}</p>
            {operation.outcome && <div className="war-operation-outcome">
              <h3>Outcome</h3><p className="war-copy">{operation.outcome}</p>
            </div>}
            {operation.repository && <div className="war-record-links">
              <a href={operation.repository} target="_blank" rel="noreferrer">Mission record <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>}
          </div>
        </div>
      </article>
    </WarRoom>
    <noscript><div className="cin-static-records">{operations.map(({ title, date, role, brief, outcome, repository }) =>
      <details key={title}><summary>{title} · {date}</summary><p>{role}</p><p>{brief}</p>
        {outcome && <p>{outcome}</p>}{repository && <a href={repository}>Mission record</a>}</details>)}</div></noscript>
  </>;
}
