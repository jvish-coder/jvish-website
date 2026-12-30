import { ClosingCta } from "@/components/ClosingCta";
import { JsonLd } from "@/components/JsonLd";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { ServicesBento } from "@/components/ServicesBento";
import { WorkshopStrip } from "@/components/WorkshopStrip";
import { getServices } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Jvish services: mall roadshows, mass walkathons, PR launches, corporate experiences, exhibition booths, and in-house fabrication across Malaysia.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-10 top-16 hidden w-28 md:block">
          <PuzzlePiece color="#BFC5FF" rotate={-12} edges={{ top: "tab", right: "blank", bottom: "tab", left: "flat" }} />
        </div>
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">Services</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-extrabold tracking-[-0.05em] md:text-6xl">
            Workshop-built. Founder-run. Pieced together on site.
          </h1>
          <p className="mt-4 max-w-2xl text-muted">
            Jvish is based in Kuala Lumpur and executes Malaysia-wide, including Klang Valley floors such as 1 Utama, public sites such as Dataran DBKL, and Stadium Merdeka.
          </p>
          <div className="mt-12">
            <ServicesBento services={services} showAllLink={false} />
          </div>
        </div>
      </section>
      <WorkshopStrip />
      <ClosingCta />
    </>
  );
}
