"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { HERO_PIECES, HERO_VIEWBOX, heroPiecePath } from "@/lib/hero-puzzle";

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
  label,
  prioritySrc,
  className = "",
}: {
  label: string;
  prioritySrc?: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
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
      <svg viewBox={HERO_VIEWBOX} className="assembled-puzzle-board" role="img" aria-label={label}>
        <defs>
          {HERO_PIECES.map((piece) => (
            <clipPath key={piece.id} id={`${uid}-${piece.id}`} clipPathUnits="userSpaceOnUse">
              <path d={heroPiecePath(piece, HERO_PIECES)} />
            </clipPath>
          ))}
        </defs>
        {HERO_PIECES.map((piece, index) => {
          const path = heroPiecePath(piece, HERO_PIECES);
          const lifted = Boolean(piece.lift);
          const pad = 36;
          return (
            <g
              key={piece.id}
              className={`puzzle-snap hero-piece ${lifted ? "hero-piece-lifted" : ""}`}
              style={{
                animationDelay: `${index * 40}ms`,
                ["--sx" as string]: `${((index % 3) - 1) * 8}px`,
                ["--sy" as string]: `${lifted ? -10 : 10}px`,
              }}
            >
              {piece.src ? (
                <image
                  href={piece.src}
                  x={piece.x - pad}
                  y={piece.y - pad}
                  width={piece.w + pad * 2}
                  height={piece.h + pad * 2}
                  preserveAspectRatio={piece.imageAnchor || "xMidYMid slice"}
                  clipPath={`url(#${uid}-${piece.id})`}
                />
              ) : (
                <path d={path} fill={piece.color} />
              )}
              {piece.video && playVideo ? (
                <foreignObject
                  x={piece.x - pad}
                  y={piece.y - pad}
                  width={piece.w + pad * 2}
                  height={piece.h + pad * 2}
                  clipPath={`url(#${uid}-${piece.id})`}
                >
                  <video
                    className="assembled-puzzle-video"
                    width={piece.w + pad * 2}
                    height={piece.h + pad * 2}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={piece.src}
                    aria-hidden="true"
                  >
                    <source src="/videos/jvish-hero-loop-v3.webm" type="video/webm" />
                    <source src="/videos/jvish-hero-loop-v3.mp4" type="video/mp4" />
                  </video>
                </foreignObject>
              ) : null}
              <path d={path} fill="none" stroke="rgba(20,20,20,0.38)" strokeWidth={1.2} strokeLinejoin="round" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
