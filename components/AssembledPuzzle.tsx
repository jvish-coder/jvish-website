"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { assembledEdges, PUZZLE_CELL } from "@/lib/assembled-puzzle";
import { puzzlePath } from "@/lib/puzzle";

export type AssembledPiece = {
  src: string;
  alt: string;
  videoSrc?: { webm?: string; mp4: string };
};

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

export function AssembledPuzzle({
  pieces,
  cols,
  label,
  prioritySrc,
  className = "",
}: {
  pieces: AssembledPiece[];
  cols: number;
  label: string;
  prioritySrc?: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const rows = Math.ceil(pieces.length / cols);
  const width = cols * PUZZLE_CELL;
  const height = rows * PUZZLE_CELL;
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    const maybePlay = () => {
      if (cancelled) return;
      setPlayVideo(!motion.matches && connectionAllowsVideo());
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
    <div className={`assembled-puzzle ${className}`}>
      {prioritySrc ? (
        <Image
          src={prioritySrc}
          alt=""
          width={1280}
          height={720}
          preload
          unoptimized
          className="assembled-puzzle-lcp"
        />
      ) : null}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="assembled-puzzle-board"
        role="img"
        aria-label={label}
      >
        <defs>
          {pieces.map((piece, index) => {
            const row = Math.floor(index / cols);
            const col = index % cols;
            const path = puzzlePath(assembledEdges(row, col, rows, cols));
            return (
              <clipPath key={piece.src} id={`${uid}-${index}`} clipPathUnits="userSpaceOnUse">
                <path d={path} transform={`translate(${col * PUZZLE_CELL} ${row * PUZZLE_CELL})`} />
              </clipPath>
            );
          })}
        </defs>
        {pieces.map((piece, index) => {
          const row = Math.floor(index / cols);
          const col = index % cols;
          const x = col * PUZZLE_CELL;
          const y = row * PUZZLE_CELL;
          const path = puzzlePath(assembledEdges(row, col, rows, cols));
          const showVideo = Boolean(piece.videoSrc && playVideo);
          return (
            <g
              key={piece.src}
              className="puzzle-snap"
              style={{
                animationDelay: `${index * 45}ms`,
                ["--sx" as string]: `${(col - (cols - 1) / 2) * 10}px`,
                ["--sy" as string]: `${(row - (rows - 1) / 2) * 8}px`,
              }}
            >
              <image
                href={piece.src}
                x={x - 40}
                y={y - 40}
                width={PUZZLE_CELL + 80}
                height={PUZZLE_CELL + 80}
                preserveAspectRatio="xMidYMid slice"
                clipPath={`url(#${uid}-${index})`}
              />
              {showVideo && piece.videoSrc ? (
                <foreignObject
                  x={x - 40}
                  y={y - 40}
                  width={PUZZLE_CELL + 80}
                  height={PUZZLE_CELL + 80}
                  clipPath={`url(#${uid}-${index})`}
                >
                  <video
                    className="assembled-puzzle-video"
                    width={PUZZLE_CELL + 80}
                    height={PUZZLE_CELL + 80}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={piece.src}
                    aria-hidden="true"
                  >
                    {piece.videoSrc.webm ? <source src={piece.videoSrc.webm} type="video/webm" /> : null}
                    <source src={piece.videoSrc.mp4} type="video/mp4" />
                  </video>
                </foreignObject>
              ) : null}
              <path
                d={path}
                transform={`translate(${x} ${y})`}
                fill="none"
                stroke="rgba(20,20,20,0.42)"
                strokeWidth={1.15}
                strokeLinejoin="round"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
