"use client";

import { useState } from "react";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { sevenSteps } from "@/lib/seed-data";
import { PUZZLE_COLORS, puzzleOverlap } from "@/lib/puzzle";

const colors = [
  PUZZLE_COLORS.coral,
  PUZZLE_COLORS.flame,
  PUZZLE_COLORS.orange,
  PUZZLE_COLORS.peri,
  PUZZLE_COLORS.yellow,
  PUZZLE_COLORS.coral,
  PUZZLE_COLORS.orange,
];

const PIECE = 188;

export function ProcessPuzzle() {
  const [active, setActive] = useState(0);
  const current = sevenSteps[active];
  const overlap = puzzleOverlap(PIECE);

  return (
    <div>
      <div className="flex items-start overflow-x-auto px-2 pb-10 pt-12">
        {sevenSteps.map((step, index) => {
          const selected = index === active;
          const edges = {
            top: index % 2 === 0 ? "tab" : "blank",
            right: index === sevenSteps.length - 1 ? "flat" : "tab",
            bottom: index % 2 === 0 ? "blank" : "tab",
            left: index === 0 ? "flat" : "blank",
          } as const;
          return (
            <button
              key={step.step}
              type="button"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              className="relative shrink-0 text-left"
              style={{
                width: PIECE,
                marginLeft: index === 0 ? 0 : -overlap,
                zIndex: selected ? 2 : 1,
              }}
              aria-pressed={selected}
            >
              <span className="relative block">
                <PuzzlePiece
                  color={colors[index]}
                  edges={edges}
                  className={`transition ${selected ? "opacity-100" : "opacity-90"}`}
                />
                <span className="pointer-events-none absolute left-1/2 top-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2 text-center">
                  <span className="block font-display text-xl font-extrabold tracking-[-0.04em] text-ink md:text-2xl">
                    {step.step}
                  </span>
                  <span className="mt-1 hidden font-editorial text-[10px] font-bold uppercase tracking-[0.12em] text-ink/80 md:block md:text-xs">
                    {step.title}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-2 max-w-2xl">
        <p className="font-editorial text-xs font-bold uppercase tracking-[0.16em] text-ink/50">
          {sevenSteps.map((step) => step.title).join(" · ")}
        </p>
        <p className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em]">{current.title}</p>
        <p className="mt-3 text-base leading-7 text-muted">{current.detail}</p>
      </div>
    </div>
  );
}
