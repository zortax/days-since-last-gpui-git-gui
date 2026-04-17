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

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function TimelineEntry({
  project,
  isLatest,
}: {
  project: Project;
  isLatest: boolean;
}) {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    setDays(daysSince(project.date));
  }, [project.date]);

  return (
    <div className="relative flex gap-6 pb-10 last:pb-0">
      {/* Vertical line */}
      <div className="flex flex-col items-center">
        <div
          className={`w-3 h-3 rounded-full mt-1.5 shrink-0 ${isLatest ? "bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.6)]" : "bg-neutral-600"}`}
        />
        <div className="w-px flex-1 bg-neutral-800" />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1 pb-2">
        <div className="flex items-baseline gap-3 flex-wrap">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-semibold text-neutral-100 hover:text-red-400 transition-colors"
            >
              {project.name}
              <span className="text-neutral-600 ml-1">↗</span>
            </a>
          ) : (
            <span className="text-lg font-semibold text-neutral-100">
              {project.name}
            </span>
          )}
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-400 tabular-nums"
            suppressHydrationWarning
          >
            {days !== null ? `${days}d ago` : "—"}
          </span>
        </div>
        <time className="text-sm text-neutral-500" suppressHydrationWarning>
          {formatDate(project.date)}
        </time>
        {project.description && (
          <p className="text-sm text-neutral-400 mt-1">
            {project.description}
          </p>
        )}
      </div>
    </div>
  );
}

export function Timeline({ projects }: { projects: Project[] }) {
  return (
    <section className="w-full max-w-lg mx-auto px-4 pb-16">
      <h2 className="text-sm uppercase tracking-widest text-neutral-500 mb-8 font-medium">
        Incident Log
      </h2>
      <div>
        {projects.map((project, i) => (
          <TimelineEntry key={project.name} project={project} isLatest={i === 0} />
        ))}
      </div>
    </section>
  );
}
