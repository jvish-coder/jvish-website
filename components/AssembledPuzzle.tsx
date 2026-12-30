"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { HERO_PIECES, HERO_VIEWBOX, heroPiecePath } from "@/lib/hero-puzzle";

const PIECE_PAD = 36;
const [VIEW_X, VIEW_Y, VIEW_W, VIEW_H] = HERO_VIEWBOX.split(" ").map(Number);

function pieceMask(path: string, piece: (typeof HERO_PIECES)[number]) {
  const x = piece.x - PIECE_PAD;
  const y = piece.y - PIECE_PAD;
  const w = piece.w + PIECE_PAD * 2;
  const h = piece.h + PIECE_PAD * 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><path d="${path}" fill="#ffffff"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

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
  const videoPiece = HERO_PIECES.find((piece) => piece.video);
  const videoPath = videoPiece ? heroPiecePath(videoPiece, HERO_PIECES) : "";
  const videoMask = videoPiece ? pieceMask(videoPath, videoPiece) : "";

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
      <div className="assembled-puzzle-stage">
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
          const pad = PIECE_PAD;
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
              <path d={path} fill="none" stroke="rgba(20,20,20,0.38)" strokeWidth={1.2} strokeLinejoin="round" />
            </g>
          );
        })}
      </svg>
      {playVideo && videoPiece ? (
        <>
          <video
            className="assembled-puzzle-video"
            style={{
              left: `${((videoPiece.x - PIECE_PAD - VIEW_X) / VIEW_W) * 100}%`,
              top: `${((videoPiece.y - PIECE_PAD - VIEW_Y) / VIEW_H) * 100}%`,
              width: `${((videoPiece.w + PIECE_PAD * 2) / VIEW_W) * 100}%`,
              height: `${((videoPiece.h + PIECE_PAD * 2) / VIEW_H) * 100}%`,
              WebkitMaskImage: videoMask,
              maskImage: videoMask,
            }}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={videoPiece.src}
            aria-hidden="true"
          >
            <source src="/videos/jvish-hero-loop-v3.webm" type="video/webm" />
            <source src="/videos/jvish-hero-loop-v3.mp4" type="video/mp4" />
          </video>
          <svg viewBox={HERO_VIEWBOX} className="assembled-puzzle-stroke" aria-hidden="true">
            <path d={videoPath} fill="none" stroke="rgba(20,20,20,0.38)" strokeWidth={1.2} strokeLinejoin="round" />
          </svg>
        </>
      ) : null}
      </div>
    </div>
  );
}
