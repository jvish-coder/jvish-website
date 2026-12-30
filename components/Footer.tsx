"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SectionEdge } from "@/components/SectionEdge";
import { SiteImage } from "@/components/SiteImage";
import { COMPANY } from "@/lib/site";

export function Footer() {
  const pathname = usePathname();
  const attachedToEnquiry = pathname === "/" || pathname === "/contact" || pathname === "/contact/";

  return (
    <footer className={`relative mt-auto band-peri text-ink ${attachedToEnquiry ? "puzzle-texture" : ""}`}>
      <SectionEdge fill="peri" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <SiteImage
            src="/images/jvish-logo.png"
            alt="Jvish"
            width={148}
            height={58}
            className="h-8 w-auto"
          />
          <p className="mt-4 max-w-xs text-sm leading-6 text-ink">
            Event management, fabrication, and on-ground activation from Kuala Lumpur.
          </p>
        </div>
        <div className="text-sm leading-7 text-ink/80">
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.18em] text-ink">Visit / Brief</p>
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
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.18em] text-ink">Explore</p>
          <p className="mt-3"><Link href="/work">Work archive</Link></p>
          <p><Link href="/services">Services</Link></p>
          <p><Link href="/about">About</Link></p>
          <p><Link href="/contact/#enquiry">Tell us about your event</Link></p>
          <p>
            <a href={COMPANY.instagramUrl} target="_blank" rel="noreferrer">
              Instagram {COMPANY.instagramHandle}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-ink/20 px-5 py-5 text-center text-xs text-ink">
        © 2026 Jvish Sdn Bhd · Kuala Lumpur, Malaysia
      </div>
    </footer>
  );
}
