"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import type { GitHubDashboardData } from "@/lib/github";
import { site } from "@/data/site";
import { routes } from "@/lib/routes";

type Day = NonNullable<GitHubDashboardData["calendar"]>["days"][number];
type Intelligence = Pick<GitHubDashboardData, "calendar" | "profile" | "year">;

function Calendar({ days }: { days: Day[] }) {
  const [index, setIndex] = useState(days.length - 1);
  const grid = useRef<HTMLDivElement>(null);
  const firstDay = new Date(days[0].date + "T00:00:00Z").getUTCDay();
  const selected = days[index] ?? days.at(-1)!;
  const columns = Math.ceil((days.length + firstDay) / 7);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    const offsets: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    const offset = offsets[event.key];
    if (offset === undefined) return;
    event.preventDefault();
    const next = Math.max(0, Math.min(days.length - 1, current + offset));
    setIndex(next);
    grid.current?.querySelector<HTMLButtonElement>('[data-day="' + next + '"]')?.focus();
  }

  return <>
    <div ref={grid} className="cin-github-calendar" role="group" aria-label="Daily contributions. Use arrow keys to inspect days."
      style={{ gridTemplateColumns: "repeat(" + columns + ", minmax(0, 1fr))" }}>
      {days.map((day, i) => {
        const description = day.date + " · " + day.count + (day.count === 1 ? " contribution" : " contributions");
        return <button key={day.date} type="button" data-day={i} data-level={day.level}
          tabIndex={i === index ? 0 : -1} aria-label={description} title={description}
          style={{ gridArea: ((i + firstDay) % 7 + 1) + " / " + (Math.floor((i + firstDay) / 7) + 1) }}
          onMouseEnter={() => setIndex(i)} onFocus={() => setIndex(i)} onClick={() => setIndex(i)} onKeyDown={(event) => onKeyDown(event, i)} />;
      })}
    </div>
    <div className="cin-calendar-detail">
      <label>Inspect date <input type="date" value={selected.date} min={days[0].date} max={days.at(-1)?.date}
        onChange={(event) => { const next = days.findIndex(({ date }) => date === event.target.value); if (next !== -1) setIndex(next); }} /></label>
      <span>{selected.count} {selected.count === 1 ? "contribution" : "contributions"}</span>
    </div>
  </>;
}

export function GitHubTelemetry() {
  const [data, setData] = useState<Intelligence | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const year = new Date().getUTCFullYear();

  useEffect(() => {
    const controller = new AbortController();
    void fetch(routes.githubApi + "?year=" + year, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("GitHub unavailable");
        const result = await response.json() as Intelligence;
        if (!controller.signal.aborted) setData(result);
      }).catch(() => { if (!controller.signal.aborted) setUnavailable(true); });
    return () => controller.abort();
  }, [year]);

  return <section className="cin-intelligence" aria-labelledby="intelligence-heading">
    <p className="cin-kicker">Live intelligence</p>
    <h2 id="intelligence-heading">GitHub Intelligence</h2>
    <div className="cin-github-profile">
      {data?.profile?.avatar && <Image src={data.profile.avatar} width={40} height={40} alt="" unoptimized />}
      <div><strong>@{data?.profile?.login ?? "aryan24cse109-dev"}</strong>
        <p>{data?.profile?.bio || "Full-stack development, backend engineering, and open-source contributions."}</p></div>
    </div>
    <div className="cin-contribution">
      <h3>Contribution Activity <span>{data?.year ?? year}</span></h3>
      {data?.calendar?.days.length ? <Calendar days={data.calendar.days} /> :
        <p className="cin-calendar-state" role="status">{data || unavailable ? "GitHub contribution calendar unavailable." : "Retrieving contribution activity…"}</p>}
    </div>
    <a className="cin-github-link" href={site.github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
  </section>;
}
