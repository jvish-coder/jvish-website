import Link from "next/link";
import { PUZZLE_COLORS } from "@/lib/puzzle";
import type { ServiceItem } from "@/lib/types";

const colors = [PUZZLE_COLORS.coral, PUZZLE_COLORS.yellow, PUZZLE_COLORS.peri, PUZZLE_COLORS.orange];

export function ServiceCard({
  service,
  index,
  className = "",
}: {
  service: ServiceItem;
  index: number;
  className?: string;
}) {
  return (
    <article
      className={`puzzle-card relative flex min-h-[540px] flex-col md:min-h-[580px] ${className}`.trim()}
      style={{ background: colors[index % colors.length], ["--tab" as string]: "#141414" }}
    >
      <div className="relative z-10 flex flex-1 flex-col p-6 md:p-8">
        <p className="sticker sticker-flame self-start" style={{ transform: `rotate(${index % 2 === 0 ? -3 : 3}deg)` }}>
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-3 max-w-[18rem] font-display text-3xl font-extrabold leading-[0.95] tracking-[-0.04em] text-ink md:text-4xl">
          <Link href={`/services/${service.slug}`}>{service.title}</Link>
        </h3>
        <p className="mt-4 max-w-[22rem] text-sm font-semibold leading-6 text-ink">{service.tagline}</p>
        <p className="mt-3 max-w-[22rem] text-sm leading-6 text-ink md:max-w-[24rem]">{service.description}</p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-4 self-start font-editorial text-sm font-bold text-ink underline decoration-warm-yellow decoration-2 underline-offset-4"
        >
          About this service
        </Link>
      </div>
    </article>
  );
}
