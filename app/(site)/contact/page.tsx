import { EnquirySection } from "@/components/EnquirySection";
import { GutterPiece } from "@/components/GutterPiece";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { SpeechBubble } from "@/components/SpeechBubble";
import { COMPANY } from "@/lib/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Tell Jvish about your event. Send an enquiry to Joey Ong and Jinny Liu, or reach them on WhatsApp, email, or Instagram. Replies within 24 hours.",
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
      <section className="relative overflow-x-clip band-yellow puzzle-texture">
        <GutterPiece side="right" color="#BFC5FF" rotate={18} edges={{ top: "tab", right: "flat", bottom: "blank", left: "tab" }} />
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SpeechBubble>
              Ask Joey &amp; Jinny
              <br />
              anything
            </SpeechBubble>
            <p className="sticker sticker-coral mt-5" style={{ transform: "rotate(-2deg)" }}>
              Contact
            </p>
            <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.05em]">
              Talk to Joey and Jinny directly.
            </h1>
            <p className="mt-4 leading-7 text-ink">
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
          <div className="relative aspect-[3/2] overflow-hidden border-2 border-ink lg:mt-16">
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
