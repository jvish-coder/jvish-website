import Link from "next/link";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { SiteImage } from "@/components/SiteImage";
import { COMPANY } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-line bg-paper text-ink">
      <div className="pointer-events-none absolute -right-12 -top-10 w-36 md:w-44">
        <PuzzlePiece color="#F79A86" rotate={18} edges={{ top: "flat", right: "flat", bottom: "tab", left: "blank" }} />
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <SiteImage
            src="/images/jvish-logo.png"
            alt="Jvish"
            width={148}
            height={58}
            className="h-8 w-auto"
          />
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
            Founder-led event management and brand activation from Kuala Lumpur.
          </p>
        </div>
        <div className="text-sm leading-7 text-ink/80">
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.18em] text-ink/45">Visit / Brief</p>
          <p className="mt-3">{COMPANY.addressLine}</p>
          <p>
            <a className="underline decoration-ink/30" href={`mailto:${COMPANY.email}`}>
              {COMPANY.email}
            </a>
          </p>
          <p>
            <a className="underline decoration-ink/30" href={COMPANY.whatsappUrl}>
              WhatsApp {COMPANY.whatsappDisplay}
            </a>
          </p>
        </div>
        <div className="text-sm leading-7 text-ink/80">
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.18em] text-ink/45">Explore</p>
          <p className="mt-3"><Link href="/work">Work archive</Link></p>
          <p><Link href="/services">Services</Link></p>
          <p><Link href="/about">About</Link></p>
          <p><Link href="/contact/#enquiry">Tell us about your event</Link></p>
          <p><Link href="/contact">Event Brief Builder</Link></p>
          <p>
            <a href={COMPANY.instagramUrl} target="_blank" rel="noreferrer">
              Instagram {COMPANY.instagramHandle}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-line px-5 py-5 text-center text-xs text-ink/45">
        © 2026 Jvish Sdn Bhd · Kuala Lumpur, Malaysia
      </div>
    </footer>
  );
}
