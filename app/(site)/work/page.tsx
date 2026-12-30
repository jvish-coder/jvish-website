import { GutterPiece } from "@/components/GutterPiece";
import { JsonLd } from "@/components/JsonLd";
import { WorkGrid } from "@/components/WorkGrid";
import { getEvents } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Jvish portfolio: mall roadshows, PR launches, walkathons, sports activations, and corporate brand events across Malaysia.",
  path: "/work",
});

export default async function WorkPage() {
  const events = await getEvents();

  return (
    <section className="relative overflow-x-clip band-peach puzzle-texture">
      <GutterPiece side="right" color="#FF8C42" rotate={16} edges={{ top: "blank", right: "flat", bottom: "tab", left: "tab" }} />
      <div className="mx-auto max-w-6xl px-5 py-16">
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ])}
        />
        <p className="sticker sticker-coral" style={{ transform: "rotate(-2deg)" }}>
          Work archive
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-extrabold tracking-[-0.05em] md:text-6xl">
          Events the founders ran <span className="marker">on the ground.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-ink">
          Twelve Jvish projects, including FitArch Walkathon 2026, Ginvera World Spa × Guardian Reset Movement, and EBENE × The IHH Sky Race 2026.
        </p>
        <div className="mt-12">
          <WorkGrid events={events} />
        </div>
      </div>
    </section>
  );
}
