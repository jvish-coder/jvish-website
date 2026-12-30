import { useId } from "react";
import {
  PUZZLE_PAD,
  PUZZLE_SIZE,
  PUZZLE_VIEWBOX,
  puzzlePath,
  type PuzzleEdges,
} from "@/lib/puzzle";

type PuzzlePieceProps = {
  edges?: PuzzleEdges;
  color?: string;
  imageSrc?: string;
  imageAlt?: string;
  rotate?: number;
  className?: string;
  label?: string;
  outline?: boolean;
  seam?: boolean;
};

const defaultEdges: PuzzleEdges = {
  top: "tab",
  right: "blank",
  bottom: "tab",
  left: "blank",
};

export function PuzzlePiece({
  edges = defaultEdges,
  color = "#19B8A6",
  imageSrc,
  imageAlt = "",
  rotate = 0,
  className = "",
  label,
  outline = false,
  seam = false,
}: PuzzlePieceProps) {
  const clipId = `puzzle-${useId().replace(/:/g, "")}`;
  const path = puzzlePath(edges);

  return (
    <svg
      viewBox={PUZZLE_VIEWBOX}
      className={`block h-auto w-full overflow-visible ${className}`}
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined }}
      role={imageSrc || label ? "img" : "presentation"}
      aria-label={imageAlt || label}
      aria-hidden={imageSrc || label ? undefined : true}
    >
      {imageSrc ? (
        <>
          <defs>
            <clipPath id={clipId}>
              <path d={path} />
            </clipPath>
          </defs>
          <image
            href={imageSrc}
            x={-PUZZLE_PAD}
            y={-PUZZLE_PAD}
            width={PUZZLE_SIZE}
            height={PUZZLE_SIZE}
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#${clipId})`}
          />
          <path
            d={path}
            fill="none"
            stroke={seam ? "#f7f5f0" : "rgba(20,20,20,0.18)"}
            strokeWidth={seam ? 3.2 : 1.1}
            strokeLinejoin="round"
          />
        </>
      ) : (
        <path
          d={path}
          fill={outline ? "#f7f5f0" : color}
          stroke={outline ? "#141414" : "none"}
          strokeWidth={outline ? 2.2 : 0}
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
