import { SectionEdge } from "@/components/SectionEdge";
import { SiteImage } from "@/components/SiteImage";
import { seedBrands } from "@/lib/seed-data";

export function TrustStrip() {
  const loop = [...seedBrands, ...seedBrands];

  return (
    <section className="relative band-yellow py-12">
      <SectionEdge fill="yellow" />
      <p className="px-5 text-center font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink">
        Brands Jvish has delivered for
      </p>
      <div className="logo-marquee mt-8">
        <div className="logo-track px-8">
          {loop.map((brand, index) => (
            <div key={`${brand.name}-${index}`} className="flex h-14 w-36 shrink-0 items-center justify-center">
              {brand.logoSrc && brand.name !== "Goldbell" ? (
                <SiteImage
                  src={brand.logoSrc}
                  alt={brand.name}
                  width={140}
                  height={56}
                  className="max-h-10 w-auto object-contain opacity-80 grayscale"
                  preload
                />
              ) : (
                <span className="text-center font-editorial text-sm font-medium tracking-wide text-ink">
                  {brand.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
