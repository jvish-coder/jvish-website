"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteImage } from "@/components/SiteImage";
import { PUZZLE_COLORS } from "@/lib/puzzle";
import { EVENT_FILTERS, type EventItem } from "@/lib/types";

const colors = [PUZZLE_COLORS.coral, PUZZLE_COLORS.flame, PUZZLE_COLORS.orange, PUZZLE_COLORS.peri, PUZZLE_COLORS.yellow];
const stickerTones = ["", "sticker-coral", "sticker-peri", "sticker-orange", ""];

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
  const featureFirst = showFilters;

  return (
    <div>
      {showFilters ? (
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Work categories">
          {EVENT_FILTERS.map((item, index) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={`sticker ${active ? "sticker-flame" : stickerTones[index % stickerTones.length]}`}
                style={{ transform: `rotate(${index % 2 === 0 ? -2 : 2}deg)` }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}
      <div className={`grid gap-x-8 gap-y-10 pr-3 md:grid-cols-2 ${showFilters ? "mt-10" : ""}`}>
        {visible.map((event, index) => (
          <Link
            key={event.slug}
            href={`/work/${event.slug}`}
            className={`puzzle-card group block p-3 ${featureFirst && index === 0 ? "md:col-span-2" : ""}`}
            style={{ ["--tab" as string]: colors[index % colors.length] }}
          >
            <div className={`relative overflow-hidden ${featureFirst && index === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
              <SiteImage
                src={event.heroImage.src}
                alt={event.heroImage.alt}
                fill
                className="photo-zoom object-cover"
                sizes={featureFirst && index === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
              />
            </div>
            <p className={`sticker mt-4 ${stickerTones[index % stickerTones.length]}`} style={{ transform: `rotate(${index % 2 === 0 ? -2 : 2}deg)` }}>
              {event.client}
            </p>
            <h3 className="type-card mt-3 text-ink">{event.title}</h3>
            {event.dateLabel || event.venue ? (
              <p className="mt-2 text-sm text-ink">
                {[event.dateLabel, event.venue].filter(Boolean).join(" · ")}
              </p>
            ) : null}
          </Link>
        ))}
      </div>
    </div>
  );
}
