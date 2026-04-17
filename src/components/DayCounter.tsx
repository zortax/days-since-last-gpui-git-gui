"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/data/projects";

function daysSince(dateStr: string): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const then = new Date(dateStr + "T00:00:00");
  const diffMs = today.getTime() - then.getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

export function DayCounter({ projects }: { projects: Project[] }) {
  const [days, setDays] = useState<number | null>(null);

  const latestDate = projects.reduce(
    (latest, p) => (p.date > latest ? p.date : latest),
    projects[0].date,
  );

  useEffect(() => {
    setDays(daysSince(latestDate));

    const interval = setInterval(() => {
      setDays(daysSince(latestDate));
    }, 60_000);

    return () => clearInterval(interval);
  }, [latestDate]);

  return (
    <section className="flex flex-col items-center gap-6 py-16 md:py-24">
      <div className="relative">
        <div
          className="text-[10rem] md:text-[14rem] font-black leading-none tabular-nums text-red-500 drop-shadow-[0_0_60px_rgba(239,68,68,0.3)]"
          suppressHydrationWarning
        >
          {days ?? "—"}
        </div>
      </div>

      <h1 className="text-center text-2xl md:text-4xl font-bold tracking-tight text-neutral-100 uppercase">
        Days Since Last
        <br />
        <span className="text-red-500">GPUI Git GUI</span>
      </h1>

      <p className="text-neutral-500 text-sm md:text-base">
        The counter has been reset{" "}
        <span className="text-neutral-300 font-semibold">
          {projects.length} {projects.length === 1 ? "time" : "times"}
        </span>
      </p>
    </section>
  );
}
