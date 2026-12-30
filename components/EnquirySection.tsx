import { EnquiryForm } from "@/components/EnquiryForm";
import { GutterPiece } from "@/components/GutterPiece";
import { SectionEdge } from "@/components/SectionEdge";

export function EnquirySection() {
  return (
    <section id="enquiry" className="relative scroll-mt-24 overflow-x-clip band-paper puzzle-texture py-20">
      <SectionEdge fill="paper" />
      <GutterPiece side="right" color="#F79A86" rotate={16} edges={{ top: "flat", right: "tab", bottom: "blank", left: "tab" }} />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="sticker sticker-coral" style={{ transform: "rotate(-2deg)" }}>
            Enquiry
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">
            Tell us about <span className="marker">your event</span>
          </h2>
          <p className="mt-4 max-w-md leading-7 text-ink">
            Share the format, date, guest count, and budget. Joey or Jinny will reply within 24 hours.
          </p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
