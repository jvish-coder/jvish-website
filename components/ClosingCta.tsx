import Link from "next/link";
import { GutterPiece } from "@/components/GutterPiece";
import { SectionEdge } from "@/components/SectionEdge";
import { SiteImage } from "@/components/SiteImage";
import { SpeechBubble } from "@/components/SpeechBubble";

export function ClosingCta() {
  return (
    <section className="relative overflow-x-clip band-coral puzzle-texture py-20">
      <SectionEdge fill="coral" />
      <GutterPiece side="left" color="#BFC5FF" rotate={-16} edges={{ top: "tab", right: "blank", bottom: "flat", left: "flat" }} />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative">
          <div className="relative aspect-[3/2] overflow-hidden border-2 border-ink">
            <SiteImage
              src="/images/founders.jpeg"
              alt="Joey Ong and Jinny Liu, co-founders of Jvish"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
        <div className="relative">
          <SpeechBubble>
            Ask Joey &amp; Jinny
            <br />
            anything
          </SpeechBubble>
          <p className="sticker mt-5" style={{ transform: "rotate(-2deg)" }}>
            Talk to Joey and Jinny directly
          </p>
          <h2 className="mt-4 max-w-xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] md:text-5xl">
            Your event is the <span className="marker">missing piece.</span>
          </h2>
          <p className="mt-4 max-w-lg text-ink">
            Brief the founders. They will be the ones on site. Share the format, scale, venue, and timing. Jvish replies within 24 hours.
          </p>
          <Link href="/contact/#enquiry" className="btn btn-yellow mt-8">
            Brief the founders
          </Link>
        </div>
      </div>
    </section>
  );
}
