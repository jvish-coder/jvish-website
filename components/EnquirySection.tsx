import { EnquiryForm } from "@/components/EnquiryForm";
import { PuzzlePiece } from "@/components/PuzzlePiece";

export function EnquirySection() {
  return (
    <section id="enquiry" className="relative scroll-mt-24 overflow-hidden bg-paper py-20">
      <div className="pointer-events-none absolute -right-12 top-10 hidden w-36 md:block">
        <PuzzlePiece color="#F79A86" rotate={16} edges={{ top: "flat", right: "tab", bottom: "blank", left: "tab" }} />
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">
            Enquiry
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">
            Tell us about your event
          </h2>
          <p className="mt-4 max-w-md leading-7 text-muted">
            Share the format, date, guest count, and budget. Joey or Jinny will reply within 1 working day.
          </p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
