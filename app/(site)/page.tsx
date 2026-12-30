import { ClosingCta } from "@/components/ClosingCta";
import { EnquirySection } from "@/components/EnquirySection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FoundersSection } from "@/components/FoundersSection";
import { Hero } from "@/components/Hero";
import { HighlightReel } from "@/components/HighlightReel";
import { JsonLd } from "@/components/JsonLd";
import { ProcessPuzzle } from "@/components/ProcessPuzzle";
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
      "Founder-led event management and brand activation in Malaysia. Joey Ong and Jinny Liu plan, fabricate, and run events on the ground from Kuala Lumpur.",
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
      <TrustStrip />
      <Reveal>
        <FoundersSection />
      </Reveal>
      <section className="bg-paper py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">
              Selected work
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">
              2026 events, then earlier work.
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
      <section className="bg-paper py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">
              Process
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold tracking-[-0.04em]">
              Seven pieces. One team on the ground.
            </h2>
            <p className="mt-4 max-w-2xl text-muted">
              Discovery, Concept, Proposal, Build, Execution, Wrap-Up, and Debrief. Both founders stay accountable, and a post-event summary follows within 5 working days.
            </p>
          </Reveal>
          <div className="mt-10">
            <ProcessPuzzle />
          </div>
        </div>
      </section>
      <section className="bg-paper py-10 pb-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">
            Services
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.04em]">What the founders run.</h2>
          <div className="mt-10">
            <ServicesBento services={services} />
          </div>
        </div>
      </section>
      <section className="bg-paper py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-center font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">
            Buyer FAQ
          </p>
          <h2 className="mt-4 text-center font-display text-4xl font-extrabold tracking-[-0.04em]">
            Questions event buyers ask.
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
