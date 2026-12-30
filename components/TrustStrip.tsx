import { SectionEdge } from "@/components/SectionEdge";
import { SiteImage } from "@/components/SiteImage";
import { seedBrands } from "@/lib/seed-data";

export function TrustStrip() {
  const marks = seedBrands.filter((brand) => brand.logoSrc);
  const loop = [...marks, ...marks];

  return (
    <section className="relative band-yellow puzzle-texture py-12">
      <SectionEdge fill="yellow" />
      <p className="px-5 text-center font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink">
        Brands Jvish has delivered for
      </p>
      <div className="logo-marquee mt-8">
        <div className="logo-track px-8">
          {loop.map((brand, index) => (
            <div key={`${brand.name}-${index}`} className="logo-tile">
              <SiteImage
                src={brand.logoSrc ?? ""}
                alt={brand.name}
                width={160}
                height={72}
                className="logo-tile-image"
                preload
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
