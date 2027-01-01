import type { Metadata } from "next";
import { COMPANY, OG_IMAGE_ALT, OG_IMAGE_PATH, SITE_URL } from "@/lib/site";
import type { Article } from "@/lib/articles";
import type { EventItem, FaqItem, ServiceItem, SiteSettings } from "@/lib/types";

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
          url: `${SITE_URL}${OG_IMAGE_PATH}`,
          width: 1200,
          height: 630,
          alt: OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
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
        image: `${SITE_URL}${OG_IMAGE_PATH}`,
        description:
          "Jvish is a Kuala Lumpur on-ground activation company: ideation, event management and in-house booth and stage fabrication, working directly with project owners and organisers across Malaysia.",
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

// CMS images arrive as full addresses; local images are paths on this site.
function absoluteUrl(src: string) {
  return /^https?:\/\//.test(src) ? src : `${SITE_URL}${src}`;
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function isoMonth(name: string, year: string) {
  const index = MONTHS.indexOf(name.slice(0, 3).toLowerCase());
  return index < 0 ? undefined : `${year}-${String(index + 1).padStart(2, "0")}`;
}

// Only what the published date label says: "November 2026", "Sep–Oct 2026" or "12 March 2027".
// Anything else gives no dates, so no Event data is written.
function publishedDates(label?: string): { startDate: string; endDate?: string } | null {
  const text = label?.trim() ?? "";
  const day = text.match(/^(\d{1,2}) ([A-Za-z]+) (\d{4})$/);
  if (day) {
    const month = isoMonth(day[2], day[3]);
    return month ? { startDate: `${month}-${day[1].padStart(2, "0")}` } : null;
  }
  const months = text.match(/^([A-Za-z]+)(?:\s*[–-]\s*([A-Za-z]+))? (\d{4})$/);
  if (!months) return null;
  const startDate = isoMonth(months[1], months[3]);
  if (!startDate) return null;
  if (!months[2]) return { startDate };
  const endDate = isoMonth(months[2], months[3]);
  return endDate ? { startDate, endDate } : null;
}

export function eventJsonLd(event: EventItem) {
  const work = {
    "@type": "CreativeWork",
    name: `${event.client} — ${event.title}`,
    description: event.summary,
    image: absoluteUrl(event.heroImage.src),
    creator: { "@id": `${SITE_URL}/#organization` },
    about: event.client,
  };
  const dates = publishedDates(event.dateLabel);

  return {
    "@context": "https://schema.org",
    "@graph": dates
      ? [
          work,
          {
            "@type": "Event",
            name: `${event.client} — ${event.title}`,
            description: event.summary,
            image: absoluteUrl(event.heroImage.src),
            ...dates,
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: event.venue
              ? { "@type": "Place", name: event.venue, address: "Malaysia" }
              : { "@type": "Place", name: "Malaysia" },
            organizer: { "@id": `${SITE_URL}/#organization` },
          },
        ]
      : [work],
  };
}

export function serviceJsonLd(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.description,
    url: `${SITE_URL}/services/${service.slug}/`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Malaysia" },
  };
}

export function articleJsonLd(article: Article) {
  const url = `${SITE_URL}/articles/${article.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    inLanguage: "en-MY",
    image: `${SITE_URL}${OG_IMAGE_PATH}`,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}
