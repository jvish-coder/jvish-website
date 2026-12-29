import { Suspense } from "react";
import { BriefFromSearch } from "@/components/BriefFromSearch";
import { EnquirySection } from "@/components/EnquirySection";
import { JsonLd } from "@/components/JsonLd";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { SiteImage } from "@/components/SiteImage";
import { SpeechBubble } from "@/components/SpeechBubble";
import { COMPANY } from "@/lib/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Event Brief Builder",
  description:
    "Tell Jvish about your event. Send an enquiry to Joey Ong and Jinny Liu, or build a structured brief. Replies within 1 working day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
    <section className="relative mx-auto grid max-w-6xl gap-12 overflow-x-clip px-5 py-16 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="pointer-events-none absolute -right-16 top-8 hidden w-40 md:block">
        <PuzzlePiece color="#BFC5FF" rotate={18} edges={{ top: "tab", right: "flat", bottom: "blank", left: "tab" }} />
      </div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <div>
        <SpeechBubble>
          Ask Joey &amp; Jinny
          <br />
          anything
        </SpeechBubble>
        <p className="mt-5 font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">
          Brief the founders
        </p>
        <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.05em]">
          Talk to Joey and Jinny directly.
        </h1>
        <p className="mt-4 leading-7 text-muted">
          The founders you brief are the founders on site. Send the enquiry form, or complete the four-step brief and send it as an enquiry, on WhatsApp, or by email.
        </p>
        <div className="relative mt-8 aspect-[3/2] overflow-hidden">
          <SiteImage
            src="/images/founders.jpeg"
            alt="Joey Ong and Jinny Liu, co-founders of Jvish"
            fill
            className="object-cover"
            sizes="40vw"
          />
        </div>
        <div className="mt-8 space-y-3 text-sm leading-6">
          <p><strong>Joey Ong</strong> · {COMPANY.founders[0].phone}</p>
          <p><strong>Jinny Liu</strong> · {COMPANY.founders[1].phone}</p>
          <p>{COMPANY.email}</p>
          <p>{COMPANY.addressLine}</p>
        </div>
      </div>
      <Suspense fallback={<div className="border border-line p-8">Loading brief builder…</div>}>
        <BriefFromSearch />
      </Suspense>
    </section>
    <EnquirySection />
  </>
  );
}
