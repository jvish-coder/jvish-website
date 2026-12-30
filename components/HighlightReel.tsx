"use client";

import { useRef, useState } from "react";
import { SectionEdge } from "@/components/SectionEdge";

const POSTER = "/videos/jvish-highlight-reel-poster-v3.jpg";
const CAPTION =
  "2026 in 66 seconds: from empty halls to finished experiences. Every set built by our own crew.";

export function HighlightReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative band-orange puzzle-texture py-20">
      <SectionEdge fill="orange" />
      <div className="mx-auto max-w-6xl px-5">
        <p className="sticker" style={{ transform: "rotate(-2deg)" }}>
          Highlight reel
        </p>
        <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">
          See us <span className="marker">in action</span>
        </h2>
        <div className="relative mt-10">
          <div className="relative aspect-video overflow-hidden border-2 border-ink bg-ink">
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
        <p className="mt-5 max-w-2xl text-sm leading-6 text-ink">{CAPTION}</p>
      </div>
    </section>
  );
}
