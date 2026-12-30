import { ClosingCta } from "@/components/ClosingCta";
import { GutterPiece } from "@/components/GutterPiece";
import { JsonLd } from "@/components/JsonLd";
import { ServicesBento } from "@/components/ServicesBento";
import { WorkshopStrip } from "@/components/WorkshopStrip";
import { getServices } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Jvish on-ground activation services: ideation and concept development, mall roadshows, mass walkathons, PR launches, corporate experiences, exhibition booths, and in-house fabrication across Malaysia.",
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
      <section className="relative overflow-x-clip band-peri-light">
        <GutterPiece side="left" color="#BFC5FF" rotate={-12} edges={{ top: "tab", right: "blank", bottom: "tab", left: "flat" }} />
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="sticker sticker-orange" style={{ transform: "rotate(-2deg)" }}>Services</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-extrabold tracking-[-0.05em] md:text-6xl">
            Workshop-built. Founder-run. <span className="marker">Pieced together</span> on site.
          </h1>
          <p className="mt-4 max-w-2xl text-ink">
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
