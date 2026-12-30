"use client";

import { useEffect, useId, useState } from "react";
import {
  PUZZLE_PAD,
  PUZZLE_SIZE,
  PUZZLE_VIEWBOX,
  puzzlePath,
  type PuzzleEdges,
} from "@/lib/puzzle";

type NetworkInformation = {
  saveData?: boolean;
  effectiveType?: string;
};

function connectionAllowsVideo() {
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  if (!connection) return true;
  if (connection.saveData) return false;
  return connection.effectiveType !== "slow-2g" && connection.effectiveType !== "2g";
}

export function PuzzleLoop({
  edges,
  poster,
  label,
}: {
  edges: PuzzleEdges;
  poster: string;
  label: string;
}) {
  const clipId = `puzzle-loop-${useId().replace(/:/g, "")}`;
  const path = puzzlePath(edges);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;

    const maybePlay = () => {
      if (cancelled) return;
      if (motion.matches || !connectionAllowsVideo()) {
        setPlay(false);
        return;
      }
      setPlay(true);
    };

    const onReady = () => {
      window.setTimeout(maybePlay, 1);
    };

    if (document.readyState === "complete") onReady();
    else window.addEventListener("load", onReady, { once: true });

    const onMotion = () => maybePlay();
    motion.addEventListener("change", onMotion);
    return () => {
      cancelled = true;
      window.removeEventListener("load", onReady);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <svg
      viewBox={PUZZLE_VIEWBOX}
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label={label}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={path} />
        </clipPath>
      </defs>
      <image
        href={poster}
        x={-PUZZLE_PAD}
        y={-PUZZLE_PAD}
        width={PUZZLE_SIZE}
        height={PUZZLE_SIZE}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
      />
      {play ? (
        <foreignObject
          x={-PUZZLE_PAD}
          y={-PUZZLE_PAD}
          width={PUZZLE_SIZE}
          height={PUZZLE_SIZE}
          clipPath={`url(#${clipId})`}
        >
          <video
            className="h-full w-full object-cover"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
            aria-hidden="true"
          >
            <source src="/videos/jvish-hero-loop-v3.webm" type="video/webm" />
            <source src="/videos/jvish-hero-loop-v3.mp4" type="video/mp4" />
          </video>
        </foreignObject>
      ) : null}
      <path
        d={path}
        fill="none"
        stroke="#f7f5f0"
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
    </svg>
  );
}
