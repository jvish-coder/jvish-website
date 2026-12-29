import Link from "next/link";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { SiteImage } from "@/components/SiteImage";
import { SpeechBubble } from "@/components/SpeechBubble";

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-paper py-20">
      <div className="pointer-events-none absolute -left-16 bottom-8 hidden w-40 md:block">
        <PuzzlePiece color="#BFC5FF" rotate={-16} edges={{ top: "tab", right: "blank", bottom: "flat", left: "flat" }} />
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative">
          <div className="relative aspect-[3/2] overflow-hidden">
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
          <div className="pointer-events-none absolute -right-4 -top-8 w-28 md:-right-8 md:-top-12 md:w-40">
            <PuzzlePiece
              outline
              rotate={16}
              edges={{ top: "tab", right: "blank", bottom: "tab", left: "blank" }}
            />
          </div>
          <SpeechBubble>
            Ask Joey &amp; Jinny
            <br />
            anything
          </SpeechBubble>
          <p className="mt-5 font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">
            Talk to Joey and Jinny directly
          </p>
          <h2 className="mt-4 max-w-xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] md:text-5xl">
            Your event is the missing piece.
          </h2>
          <p className="mt-4 max-w-lg text-muted">
            Brief the founders. They will be the ones on site. Share the format, scale, venue, and timing. Jvish replies within 24 hours.
          </p>
          <Link
            href="/contact/#enquiry"
            className="mt-8 inline-flex bg-ink px-5 py-3 font-editorial text-sm font-bold text-white"
          >
            Brief the founders
          </Link>
        </div>
      </div>
    </section>
  );
}
