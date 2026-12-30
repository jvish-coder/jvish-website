"use client";

import { useRef, useState } from "react";
import { PuzzlePiece } from "@/components/PuzzlePiece";

const POSTER = "/videos/jvish-highlight-reel-poster-v3.jpg";
const CAPTION =
  "2026 in 66 seconds: from empty halls to finished experiences. Every set built by our own crew.";

export function HighlightReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative overflow-hidden bg-paper py-20">
      <div className="pointer-events-none absolute -left-10 top-8 hidden w-28 md:block">
        <PuzzlePiece color="#FF8C42" rotate={-14} edges={{ top: "tab", right: "blank", bottom: "tab", left: "flat" }} />
      </div>
      <div className="mx-auto max-w-6xl px-5">
        <p className="font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">
          Highlight reel
        </p>
        <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">
          See us in action
        </h2>
        <div className="relative mt-10">
          <div className="pointer-events-none absolute -left-4 -top-6 z-10 hidden w-16 md:block">
            <PuzzlePiece color="#F79A86" rotate={-18} edges={{ top: "flat", right: "tab", bottom: "blank", left: "tab" }} />
          </div>
          <div className="pointer-events-none absolute -bottom-6 -right-3 z-10 hidden w-16 md:block">
            <PuzzlePiece color="#BFC5FF" rotate={16} edges={{ top: "tab", right: "flat", bottom: "tab", left: "blank" }} />
          </div>
          <div className="relative aspect-video overflow-hidden bg-ink">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              controls
              playsInline
              preload="none"
              poster={POSTER}
              width={1920}
              height={1080}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
            >
              <source src="/videos/jvish-highlight-reel-v3.mp4" type="video/mp4" />
            </video>
            {playing ? null : (
              <button
                type="button"
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-[#ffef7d] text-ink shadow-[4px_4px_0_#141414]"
                aria-label="Play the 2026 highlight reel"
                onClick={() => {
                  void videoRef.current?.play();
                }}
              >
                <span className="ml-1 border-y-[10px] border-l-[16px] border-y-transparent border-l-ink" />
              </button>
            )}
          </div>
        </div>
        <p className="mt-5 max-w-2xl text-sm leading-6 text-muted">{CAPTION}</p>
      </div>
    </section>
  );
}
