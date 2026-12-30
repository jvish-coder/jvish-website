import type { Metadata } from "next";
import { COMPANY, SITE_URL } from "@/lib/site";
import type { EventItem, FaqItem, SiteSettings } from "@/lib/types";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "en-MY": url,
        "x-default": url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: COMPANY.legalName,
      locale: "en_MY",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: "Jvish Sdn Bhd — event management and brand activation in Malaysia",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/images/og-image.jpg`],
    },
  };
}

export function organizationJsonLd(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: settings.companyName || COMPANY.legalName,
        alternateName: COMPANY.alternateName,
        url: SITE_URL,
        logo: `${SITE_URL}/images/jvish-logo.png`,
        image: `${SITE_URL}/images/og-image.jpg`,
        description:
          "Event management and brand activation agency in Kuala Lumpur. Jvish plans, fabricates, and executes events in-house.",
        foundingDate: COMPANY.foundingDate,
        email: settings.email || COMPANY.email,
        telephone: `+${settings.whatsapp || COMPANY.whatsappE164}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY.streetAddress,
          addressLocality: COMPANY.locality,
          postalCode: COMPANY.postalCode,
          addressRegion: COMPANY.region,
          addressCountry: COMPANY.country,
        },
        areaServed: { "@type": "Country", name: "Malaysia" },
        founder: COMPANY.founders.map((founder) => ({
          "@type": "Person",
          name: founder.name,
          jobTitle: founder.role,
        })),
        sameAs: [settings.instagramUrl || COMPANY.instagramUrl],
      },
    ],
  };
}

export function highlightReelJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "See us in action",
    description:
      "2026 in 66 seconds: from empty halls to finished experiences. Every set built by our own crew.",
    thumbnailUrl: `${SITE_URL}/videos/jvish-highlight-reel-poster-v3.jpg`,
    contentUrl: `${SITE_URL}/videos/jvish-highlight-reel-v3.mp4`,
    uploadDate: "2026-12-30",
    duration: "PT1M6S",
  };
}

export function faqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function eventJsonLd(event: EventItem) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: `${event.client} — ${event.title}`,
        description: event.summary,
        image: `${SITE_URL}${event.heroImage.src}`,
        creator: { "@id": `${SITE_URL}/#organization` },
        about: event.client,
      },
      {
        "@type": "Event",
        name: `${event.client} — ${event.title}`,
        description: event.summary,
        image: `${SITE_URL}${event.heroImage.src}`,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: event.venue
          ? { "@type": "Place", name: event.venue, address: "Malaysia" }
          : { "@type": "Place", name: "Malaysia" },
        organizer: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}
