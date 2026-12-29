"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { SiteImage } from "@/components/SiteImage";
import { PUZZLE_COLORS } from "@/lib/puzzle";
import { EVENT_FILTERS, type EventItem } from "@/lib/types";

const colors = [PUZZLE_COLORS.coral, PUZZLE_COLORS.flame, PUZZLE_COLORS.orange, PUZZLE_COLORS.peri, PUZZLE_COLORS.yellow];

export function WorkGrid({
  events,
  showFilters = true,
}: {
  events: EventItem[];
  showFilters?: boolean;
}) {
  const [filter, setFilter] = useState<(typeof EVENT_FILTERS)[number]["id"]>("all");
  const visible = useMemo(
    () => (filter === "all" ? events : events.filter((event) => event.category === filter)),
    [events, filter],
  );

  return (
    <div>
      {showFilters ? (
        <div className="flex flex-wrap gap-x-5 gap-y-2" role="tablist" aria-label="Work categories">
          {EVENT_FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={`font-editorial text-sm font-semibold ${
                  active ? "text-ink underline decoration-warm-yellow decoration-2 underline-offset-8" : "text-muted"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}
      <div className={`grid gap-x-6 gap-y-14 md:grid-cols-2 ${showFilters ? "mt-10" : ""}`}>
        {visible.map((event, index) => (
          <Link
            key={event.slug}
            href={`/work/${event.slug}`}
            className={`group relative ${index === 0 ? "md:col-span-2" : ""}`}
          >
            <div className={`relative overflow-hidden ${index === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
              <SiteImage
                src={event.heroImage.src}
                alt={event.heroImage.alt}
                fill
                className="photo-zoom object-cover"
                sizes={index === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
              />
            </div>
            <div className="pointer-events-none absolute -right-3 -top-10 w-32 md:-right-5 md:w-40">
              <PuzzlePiece
                color={colors[index % colors.length]}
                rotate={index % 2 === 0 ? 18 : -14}
                edges={{ top: "tab", right: "blank", bottom: "tab", left: "blank" }}
              />
            </div>
            <p className="mt-4 font-editorial text-xs font-bold uppercase tracking-[0.18em] text-ink/50">
              {event.client}
            </p>
            <h3 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink">{event.title}</h3>
            {event.dateLabel || event.venue ? (
              <p className="mt-2 text-sm text-muted">
                {[event.dateLabel, event.venue].filter(Boolean).join(" · ")}
              </p>
            ) : null}
          </Link>
        ))}
      </div>
    </div>
  );
}
