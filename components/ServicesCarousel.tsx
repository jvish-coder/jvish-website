"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { ServiceCard } from "@/components/ServiceCard";
import { PUZZLE_COLORS } from "@/lib/puzzle";
import type { ServiceItem } from "@/lib/types";

const indicatorColors = [
  PUZZLE_COLORS.coral,
  PUZZLE_COLORS.yellow,
  PUZZLE_COLORS.peri,
  PUZZLE_COLORS.orange,
  PUZZLE_COLORS.flame,
];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ServicesCarousel({ services }: { services: ServiceItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const labelId = useId();
  const [index, setIndex] = useState(0);
  const lastIndex = Math.max(services.length - 1, 0);

  function cardStep() {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("[data-service-card]");
    if (!track || !card) return 0;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    return card.getBoundingClientRect().width + gap;
  }

  function goTo(next: number) {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(lastIndex, next));
    const step = cardStep();
    track.scrollTo({
      left: clamped * step,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
    setIndex(clamped);
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const syncIndex = () => {
      const step = cardStep();
      if (!step) return;
      const next = Math.round(track.scrollLeft / step);
      setIndex(Math.max(0, Math.min(lastIndex, next)));
    };

    track.addEventListener("scroll", syncIndex, { passive: true });
    window.addEventListener("resize", syncIndex);
    return () => {
      track.removeEventListener("scroll", syncIndex);
      window.removeEventListener("resize", syncIndex);
    };
  }, [lastIndex]);

  const current = services[index];

  return (
    <div>
      <div
        className="services-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-labelledby={labelId}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(index + 1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(index - 1);
          } else if (event.key === "Home") {
            event.preventDefault();
            goTo(0);
          } else if (event.key === "End") {
            event.preventDefault();
            goTo(lastIndex);
          }
        }}
      >
        <p id={labelId} className="sr-only">
          Services
        </p>
        <div
          ref={trackRef}
          className="services-carousel-track"
          tabIndex={0}
          aria-label="Service cards. Use the left and right arrow keys to move between services."
        >
          {services.map((service, serviceIndex) => (
            <div
              key={service.slug}
              className="services-carousel-card"
              data-service-card=""
              role="group"
              aria-roledescription="slide"
              aria-label={`${serviceIndex + 1} of ${services.length}: ${service.title}`}
            >
              <ServiceCard service={service} index={serviceIndex} compact />
            </div>
          ))}
        </div>
        <div className="services-carousel-controls">
          <button
            type="button"
            className="btn btn-white services-carousel-arrow"
            aria-label="Previous service"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
          >
            Prev
          </button>
          <div className="services-carousel-dots" role="group" aria-label="Service slides">
            {services.map((service, serviceIndex) => {
              const selected = serviceIndex === index;
              return (
                <button
                  key={service.slug}
                  type="button"
                  className={`services-carousel-dot${selected ? " is-active" : ""}`}
                  aria-label={`Show ${service.title}`}
                  aria-current={selected ? "true" : undefined}
                  onClick={() => goTo(serviceIndex)}
                >
                  <PuzzlePiece
                    color={indicatorColors[serviceIndex % indicatorColors.length]}
                    outline={!selected}
                    edges={{
                      top: "tab",
                      right: serviceIndex % 2 === 0 ? "blank" : "tab",
                      bottom: "blank",
                      left: serviceIndex % 2 === 0 ? "tab" : "blank",
                    }}
                  />
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="btn btn-yellow services-carousel-arrow"
            aria-label="Next service"
            disabled={index === lastIndex}
            onClick={() => goTo(index + 1)}
          >
            Next
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {current ? `${index + 1} of ${services.length}: ${current.title}` : ""}
        </p>
      </div>
      <div className="mt-10 flex flex-col gap-3 border-t border-line pt-7 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm leading-6 text-ink">
          Jvish also covers exhibition booths, carnivals, gala dinners, competitions, private dinners, in-house fabrication, and selected on-ground coordination.
        </p>
        <Link href="/services" className="font-editorial text-sm font-bold text-ink underline decoration-warm-yellow decoration-2 underline-offset-4">
          See all capabilities
        </Link>
      </div>
    </div>
  );
}
