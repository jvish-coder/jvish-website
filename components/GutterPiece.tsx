import { PuzzlePiece } from "@/components/PuzzlePiece";
import type { PuzzleEdges } from "@/lib/puzzle";

export function GutterPiece({
  side,
  color,
  rotate = 12,
  edges,
}: {
  side: "left" | "right";
  color: string;
  rotate?: number;
  edges?: PuzzleEdges;
}) {
  return (
    <div
      className={`gutter-piece pointer-events-none absolute top-16 hidden w-16 xl:block ${
        side === "left" ? "left-2" : "right-2"
      }`}
      aria-hidden="true"
    >
      <PuzzlePiece color={color} rotate={rotate} edges={edges} />
    </div>
  );
}
