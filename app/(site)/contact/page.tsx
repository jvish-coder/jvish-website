import { EnquirySection } from "@/components/EnquirySection";
import { JsonLd } from "@/components/JsonLd";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { SiteImage } from "@/components/SiteImage";
import { SpeechBubble } from "@/components/SpeechBubble";
import { COMPANY } from "@/lib/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Tell Jvish about your event. Send an enquiry to Joey Ong and Jinny Liu, or reach them on WhatsApp, email, or Instagram. Replies within 1 working day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-16 top-8 hidden w-40 md:block">
          <PuzzlePiece color="#BFC5FF" rotate={18} edges={{ top: "tab", right: "flat", bottom: "blank", left: "tab" }} />
        </div>
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SpeechBubble>
              Ask Joey &amp; Jinny
              <br />
              anything
            </SpeechBubble>
            <p className="mt-5 font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">
              Contact
            </p>
            <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.05em]">
              Talk to Joey and Jinny directly.
            </h1>
            <p className="mt-4 leading-7 text-muted">
              The founders you write to are the founders on site. Send the enquiry form, or reach them on WhatsApp, email, or Instagram.
            </p>
            <div className="mt-8 space-y-3 text-sm leading-6">
              <p>
                <a className="underline decoration-ink/30" href={COMPANY.whatsappUrl} target="_blank" rel="noreferrer">
                  WhatsApp {COMPANY.whatsappDisplay}
                </a>
              </p>
              <p>
                <a className="underline decoration-ink/30" href={`mailto:${COMPANY.email}`}>
                  {COMPANY.email}
                </a>
              </p>
              <p>
                <a className="underline decoration-ink/30" href={COMPANY.instagramUrl} target="_blank" rel="noreferrer">
                  Instagram {COMPANY.instagramHandle}
                </a>
              </p>
              <p>{COMPANY.addressLine}</p>
            </div>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden lg:mt-16">
            <SiteImage
              src="/images/founders.jpeg"
              alt="Joey Ong and Jinny Liu, co-founders of Jvish"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
