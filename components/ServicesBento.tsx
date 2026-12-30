import Link from "next/link";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { PUZZLE_COLORS } from "@/lib/puzzle";
import type { ServiceItem } from "@/lib/types";

const colors = [PUZZLE_COLORS.coral, PUZZLE_COLORS.flame, PUZZLE_COLORS.orange, PUZZLE_COLORS.peri];
const edgeSets = [
  { top: "tab", right: "blank", bottom: "tab", left: "blank" },
  { top: "blank", right: "tab", bottom: "blank", left: "tab" },
  { top: "tab", right: "blank", bottom: "tab", left: "tab" },
  { top: "blank", right: "tab", bottom: "tab", left: "blank" },
] as const;
const rotations = [-18, 16, -14, 20];

export function ServicesBento({
  services,
  showAllLink = true,
}: {
  services: ServiceItem[];
  showAllLink?: boolean;
}) {
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((service, index) => (
          <article
            key={service.slug}
            className="relative flex min-h-[540px] flex-col overflow-hidden bg-white md:min-h-[580px]"
          >
            <div
              className="pointer-events-none absolute -bottom-16 -right-10 w-[62%] md:-bottom-20 md:-right-12 md:w-[56%]"
              style={{ transform: `rotate(${rotations[index % rotations.length]}deg)` }}
            >
              <PuzzlePiece
                color={colors[index % colors.length]}
                edges={edgeSets[index % edgeSets.length]}
                label={service.title}
              />
            </div>
            <div className="relative z-10 flex flex-1 flex-col p-6 md:p-8">
              <p className="font-editorial text-xs font-bold tracking-[0.18em] text-ink/45">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 max-w-[18rem] font-display text-3xl font-extrabold leading-[0.95] tracking-[-0.04em] text-ink md:text-4xl">
                <Link href={`/services/${service.slug}`}>{service.title}</Link>
              </h3>
              <p className="mt-4 max-w-[22rem] text-sm font-semibold leading-6 text-ink">{service.tagline}</p>
              <p className="mt-3 max-w-[16.5rem] text-sm leading-6 text-muted md:max-w-[18rem]">{service.description}</p>
              <Link
                href={`/services/${service.slug}`}
                className="mt-4 self-start font-editorial text-sm font-bold text-ink underline decoration-warm-yellow decoration-2 underline-offset-4"
              >
                About this service
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 flex flex-col gap-3 border-t border-line pt-7 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm leading-6 text-muted">
          Jvish also covers exhibition booths, carnivals, gala dinners, competitions, private dinners, in-house fabrication, and selected on-ground coordination.
        </p>
        {showAllLink ? (
          <Link href="/services" className="font-editorial text-sm font-bold text-ink underline decoration-warm-yellow decoration-2 underline-offset-4">
            See all capabilities
          </Link>
        ) : null}
      </div>
    </div>
  );
}
