import type { PuzzleEdges } from "@/lib/puzzle";

export const PUZZLE_CELL = 100;

export function assembledEdges(
  row: number,
  col: number,
  rows: number,
  cols: number,
): PuzzleEdges {
  const bottom: PuzzleEdges["bottom"] =
    row === rows - 1 ? "flat" : (row + col) % 2 === 0 ? "tab" : "blank";
  const right: PuzzleEdges["right"] =
    col === cols - 1 ? "flat" : (row + col) % 2 === 0 ? "blank" : "tab";
  const top: PuzzleEdges["top"] =
    row === 0 ? "flat" : (row - 1 + col) % 2 === 0 ? "blank" : "tab";
  const left: PuzzleEdges["left"] =
    col === 0 ? "flat" : (row + col - 1) % 2 === 0 ? "tab" : "blank";
  return { top, right, bottom, left };
}
