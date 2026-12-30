import Link from "next/link";
import { ServiceCard } from "@/components/ServiceCard";
import type { ServiceItem } from "@/lib/types";

export function ServicesBento({
  services,
  showAllLink = true,
}: {
  services: ServiceItem[];
  showAllLink?: boolean;
}) {
  return (
    <div>
      <div className="grid gap-6 pr-3 md:grid-cols-2">
        {services.map((service, index) => (
          <ServiceCard key={service.slug} service={service} index={index} />
        ))}
      </div>
      <div className="mt-10 flex flex-col gap-3 border-t border-line pt-7 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm leading-6 text-ink">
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
