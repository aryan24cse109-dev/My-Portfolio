"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import type { GitHubDashboardData } from "@/lib/github";
import { site } from "@/data/site";
import { routes } from "@/lib/routes";

type Day = NonNullable<GitHubDashboardData["calendar"]>["days"][number];
type Intelligence = Pick<GitHubDashboardData, "calendar" | "profile">;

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
  const [data, setData] = useState<Intelligence | null>();

  useEffect(() => {
    const controller = new AbortController();
    void fetch(routes.githubApi + "?period=rolling", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("GitHub unavailable");
        const result = await response.json() as Intelligence;
        if (!controller.signal.aborted) setData(result);
      }).catch(() => { if (!controller.signal.aborted) setData(null); });
    return () => controller.abort();
  }, []);

  const profile = data?.profile;
  const calendar = data?.calendar?.days.length ? data.calendar : null;
  const loading = data === undefined;

  return <section className="cin-intelligence" aria-labelledby="intelligence-heading">
    <h2 id="intelligence-heading" data-command-reveal>GitHub Intelligence</h2>
    <div className="cin-github-profile" data-command-reveal>
      {profile ? <>
        {profile.avatar && <Image src={profile.avatar} width={60} height={60} alt="" unoptimized />}
        <div><strong>@{profile.login}</strong>
          {profile.bio && <p>{profile.bio}</p>}
        </div>
      </> : <p role="status">{loading ? "Retrieving GitHub profile…" : "GitHub profile unavailable."}</p>}
    </div>
    <div className="cin-contribution" aria-label="Contribution activity">
      <p className="cin-calendar-state" data-command-reveal role={calendar ? undefined : "status"}>
        {calendar ? <><strong>{calendar.total.toLocaleString("en-US")}</strong>
          {" "}{calendar.total === 1 ? "contribution" : "contributions"} in the last year</> :
          loading ? "Retrieving contribution activity…" : "GitHub contribution calendar unavailable."}
      </p>
      <div className="cin-calendar-content" data-command-reveal>
        {calendar && <Calendar days={calendar.days} />}
      </div>
    </div>
    <a className="cin-github-link" data-command-reveal href={site.github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
  </section>;
}
