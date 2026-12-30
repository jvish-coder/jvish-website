import Link from "next/link";
import { GutterPiece } from "@/components/GutterPiece";
import { SectionEdge } from "@/components/SectionEdge";
import { SiteImage } from "@/components/SiteImage";
import { SpeechBubble } from "@/components/SpeechBubble";
import { COMPANY } from "@/lib/site";

const comparison = [
  {
    typical: "A coordinator is sent to site",
    jvish: "Both founders are physically on site",
  },
  {
    typical: "Vendors build the booth and stage",
    jvish: "Jvish builds it in its own workshop",
  },
  {
    typical: "Handoffs between pitch, build, and run",
    jvish: "One team from first brief to pack-down",
  },
];

export function FoundersSection() {
  return (
    <section id="founders" className="relative scroll-mt-24 overflow-x-clip band-peri puzzle-texture py-20 md:py-28">
      <SectionEdge fill="peri" />
      <GutterPiece side="right" color="#FF8C42" rotate={18} edges={{ top: "tab", right: "flat", bottom: "blank", left: "tab" }} />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="relative">
          <div className="relative aspect-[3/2] overflow-hidden border-2 border-ink">
            <SiteImage
              src="/images/founders.jpeg"
              alt="Joey Ong and Jinny Liu on site at the Syahirah launch"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-4">
            <p className="sticker" style={{ transform: "rotate(-3deg)" }}>
              Meet the founders
            </p>
            <SpeechBubble>
              Ask Joey &amp; Jinny
              <br />
              anything
            </SpeechBubble>
          </div>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] md:text-5xl">
            The founders placing every piece are <span className="marker">on the floor.</span>
          </h2>
          <p className="mt-5 text-base leading-7 text-ink">
            We are physically on the ground at every event. Not sending a coordinator. Not checking in remotely. Actually there. From the first brief to pack-down, Joey Ong and Jinny Liu run every project personally.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {COMPANY.founders.map((founder) => (
              <div key={founder.name}>
                <p className="font-display text-2xl font-extrabold tracking-[-0.03em]">{founder.name}</p>
                <p className="mt-1 text-sm text-muted">{founder.role}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="btn btn-yellow"
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp {COMPANY.whatsappDisplay}
            </a>
            <Link className="btn btn-white" href="/contact/#enquiry">
              Tell us about your event
            </Link>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-16 max-w-6xl px-5">
        <p className="sticker" style={{ transform: "rotate(2deg)" }}>
          How we&apos;re different
        </p>
        <div className="puzzle-card mt-6 px-4" style={{ ["--tab" as string]: "#ffef7d" }}>
          <div className="grid grid-cols-2 border-b border-line py-3 font-editorial text-xs font-bold uppercase tracking-[0.16em] text-ink">
            <p>Typical agency</p>
            <p>Jvish</p>
          </div>
          {comparison.map((row) => (
            <div key={row.jvish} className="grid grid-cols-2 gap-4 border-b border-line py-5 last:border-b-0">
              <p className="text-sm leading-6 text-ink md:text-base">{row.typical}</p>
              <p className="text-sm font-semibold leading-6 text-ink md:text-base">{row.jvish}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
