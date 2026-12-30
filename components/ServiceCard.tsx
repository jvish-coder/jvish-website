import Link from "next/link";
import { PUZZLE_COLORS } from "@/lib/puzzle";
import type { ServiceItem } from "@/lib/types";

const colors = [PUZZLE_COLORS.coral, PUZZLE_COLORS.yellow, PUZZLE_COLORS.peri, PUZZLE_COLORS.orange];

export function ServiceCard({
  service,
  index,
  compact = false,
  className = "",
}: {
  service: ServiceItem;
  index: number;
  compact?: boolean;
  className?: string;
}) {
  return (
    <article
      className={`puzzle-card relative flex flex-col ${compact ? "service-card-compact h-full" : "min-h-[540px] md:min-h-[580px]"} ${className}`.trim()}
      style={{ background: colors[index % colors.length], ["--tab" as string]: "#141414" }}
    >
      <div className={`relative z-10 flex flex-1 flex-col ${compact ? "p-3.5 md:px-4 md:py-3" : "p-6 md:p-8"}`}>
        <p className="sticker sticker-flame self-start" style={{ transform: `rotate(${index % 2 === 0 ? -3 : 3}deg)` }}>
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3
          className={`font-display font-extrabold tracking-[-0.04em] text-ink ${
            compact
              ? "mt-1.5 text-[1.625rem] leading-[1.02] md:text-[1.7rem]"
              : "mt-3 max-w-[18rem] text-3xl leading-[0.95] md:text-4xl"
          }`}
        >
          <Link href={`/services/${service.slug}`}>{service.title}</Link>
        </h3>
        <p className={`font-semibold text-ink ${compact ? "mt-1.5 text-sm leading-[1.15rem]" : "mt-4 max-w-[22rem] text-sm leading-6"}`}>
          {service.tagline}
        </p>
        <p className={`text-ink ${compact ? "mt-1.5 text-sm leading-[1.15rem]" : "mt-3 max-w-[22rem] text-sm leading-6 md:max-w-[24rem]"}`}>
          {service.description}
        </p>
        <Link
          href={`/services/${service.slug}`}
          className={`self-start font-editorial text-sm font-bold text-ink underline decoration-warm-yellow decoration-2 underline-offset-4 ${compact ? "mt-2" : "mt-4"}`}
        >
          About this service
        </Link>
      </div>
    </article>
  );
}
