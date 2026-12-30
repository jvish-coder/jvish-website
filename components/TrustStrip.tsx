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
            <div key={`${brand.name}-${index}`} className="flex h-16 w-40 shrink-0 items-center justify-center">
              <SiteImage
                src={brand.logoSrc ?? ""}
                alt={brand.name}
                width={160}
                height={64}
                className="max-h-12 w-auto max-w-[9.5rem] object-contain"
                preload
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
