import { ClosingCta } from "@/components/ClosingCta";
import { EnquirySection } from "@/components/EnquirySection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FoundersSection } from "@/components/FoundersSection";
import { Hero } from "@/components/Hero";
import { HighlightReel } from "@/components/HighlightReel";
import { JsonLd } from "@/components/JsonLd";
import { OfferStrip } from "@/components/OfferStrip";
import { ProcessPuzzle } from "@/components/ProcessPuzzle";
import { SectionEdge } from "@/components/SectionEdge";
import { Reveal } from "@/components/Reveal";
import { ServicesBento } from "@/components/ServicesBento";
import { TrustStrip } from "@/components/TrustStrip";
import { WorkGrid } from "@/components/WorkGrid";
import { WorkshopStrip } from "@/components/WorkshopStrip";
import { getEvents, getFaqs, getServices } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd, highlightReelJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "Jvish Sdn Bhd — Event Management & Brand Activation Malaysia",
    description:
      "Jvish is a Kuala Lumpur event management and fabrication company: event coordination, in-house booth and stage fabrication, and on-ground brand activation across Malaysia.",
    path: "/",
  }),
  title: {
    absolute: "Jvish Sdn Bhd — Event Management & Brand Activation Malaysia",
  },
};

export default async function HomePage() {
  const [events, services, faqs] = await Promise.all([
    getEvents(),
    getServices(),
    getFaqs(),
  ]);

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }])} />
      <JsonLd data={highlightReelJsonLd()} />
      <Hero />
      <OfferStrip />
      <TrustStrip />
      <Reveal>
        <FoundersSection />
      </Reveal>
      <section className="relative band-peach py-20">
        <SectionEdge fill="peach" />
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="sticker sticker-coral" style={{ transform: "rotate(-2deg)" }}>
              Selected work
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">
              <span className="marker">2026 events</span>, then earlier work.
            </h2>
          </Reveal>
          <div className="mt-12">
            <WorkGrid events={events} showFilters={false} />
          </div>
        </div>
      </section>
      <HighlightReel />
      <Reveal>
        <WorkshopStrip />
      </Reveal>
      <section className="relative band-peri py-20">
        <SectionEdge fill="peri" />
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="sticker" style={{ transform: "rotate(2deg)" }}>
              Process
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold tracking-[-0.04em]">
              Seven pieces. <span className="marker">One team</span> on the ground.
            </h2>
            <p className="mt-4 max-w-2xl text-ink">
              Discovery, Concept, Proposal, Build, Execution, Wrap-Up, and Debrief. Both founders stay accountable, and a post-event summary follows within 5 working days.
            </p>
          </Reveal>
          <div className="mt-10">
            <ProcessPuzzle />
          </div>
        </div>
      </section>
      <section className="relative band-peach py-10 pb-20">
        <SectionEdge fill="peach" />
        <div className="mx-auto max-w-6xl px-5">
          <p className="sticker sticker-orange" style={{ transform: "rotate(-2deg)" }}>
            Services
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.04em]">What the founders <span className="marker">run.</span></h2>
          <div className="mt-10">
            <ServicesBento services={services} />
          </div>
        </div>
      </section>
      <section className="relative band-yellow py-20">
        <SectionEdge fill="yellow" />
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-center">
            <span className="sticker sticker-peri" style={{ transform: "rotate(2deg)" }}>
              Buyer FAQ
            </span>
          </p>
          <h2 className="mt-4 text-center font-display text-4xl font-extrabold tracking-[-0.04em]">
            Questions event buyers <span className="marker">ask.</span>
          </h2>
          <div className="mt-10">
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </section>
      <ClosingCta />
      <EnquirySection />
    </>
  );
}
