import { sanityClient } from "@/sanity/lib/client";
import { isSanityConfigured } from "@/sanity/env";
import {
  addedFaqs,
  seedEvents,
  seedFaqs,
  seedServices,
  seedSettings,
} from "@/lib/seed-data";
import type {
  ContentImage,
  EventCategory,
  EventItem,
  FaqItem,
  ServiceItem,
  SiteSettings,
} from "@/lib/types";

const eventQuery = `*[_type == "event"] | order(sortOrder asc) {
  title,
  "slug": slug.current,
  client,
  category,
  dateLabel,
  venue,
  "heroImage": {
    "src": heroImage.asset->url,
    "alt": heroImage.alt
  },
  "gallery": gallery[]{
    "src": asset->url,
    "alt": alt
  },
  summary,
  challenge,
  execution,
  deliverables,
  featured,
  sortOrder
}`;

const serviceQuery = `*[_type == "service"] | order(sortOrder asc) {
  title,
  "slug": slug.current,
  tagline,
  description,
  deliverables,
  iconKey,
  sortOrder
}`;

const faqQuery = `*[_type == "faqItem"] | order(sortOrder asc) {
  question,
  answer,
  sortOrder
}`;

const settingsQuery = `*[_type == "siteSettings"][0]{
  companyName,
  tagline,
  email,
  whatsapp,
  instagramUrl,
  ga4MeasurementId,
  heroHeadline,
  heroSubheadline
}`;

const categoryLabels: Record<EventCategory, string> = {
  "mall-roadshows-pr-launches": "Mall Roadshows & PR Launches",
  "mass-sports-activations": "Mass & Sports Activations",
  "corporate-brand-events": "Corporate & Brand Events",
};

function isCategory(value: string): value is EventCategory {
  return value in categoryLabels;
}

function asImage(image: ContentImage | undefined, fallbackAlt: string): ContentImage | null {
  if (!image?.src) return null;
  return {
    src: image.src,
    alt: image.alt || fallbackAlt,
    width: image.width,
    height: image.height,
  };
}

async function fetchSanity<T>(query: string): Promise<T | null> {
  if (!isSanityConfigured || !sanityClient) return null;
  try {
    return await sanityClient.fetch<T>(query);
  } catch {
    return null;
  }
}

// Text in the CMS can still carry the earlier wording: "Verified work" reads oddly
// to a customer, and the reply time is 24 hours everywhere.
function currentWording(text: string) {
  return text
    .replace(/\bVerified work\b/g, "Recent work")
    .replace(/\bRecent verified launches\b/g, "Recent launches")
    .replace(/\bVerified venues\b/g, "Recent venues")
    .replace(/\bwithin 1 working day\b/g, "within 24 hours");
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const remote = await fetchSanity<Partial<SiteSettings>>(settingsQuery);
  if (!remote?.companyName) return seedSettings;
  return {
    ...seedSettings,
    ...remote,
    ga4MeasurementId:
      remote.ga4MeasurementId && !remote.ga4MeasurementId.includes("XXXX")
        ? remote.ga4MeasurementId
        : undefined,
  };
}

export async function getEvents(): Promise<EventItem[]> {
  const remote = await fetchSanity<
    Array<
      Omit<EventItem, "category" | "categoryLabel" | "heroImage" | "gallery"> & {
        category?: string;
        heroImage?: ContentImage;
        gallery?: ContentImage[];
      }
    >
  >(eventQuery);

  if (!remote?.length) return seedEvents;

  const mapped: EventItem[] = [];
  for (const event of remote) {
    const category =
      event.category && isCategory(event.category)
        ? event.category
        : "corporate-brand-events";
    const heroImage = asImage(event.heroImage, event.title);
    if (!event.slug || !heroImage) continue;
    mapped.push({
      title: event.title,
      slug: event.slug,
      client: event.client,
      category,
      categoryLabel: categoryLabels[category],
      dateLabel: event.dateLabel,
      venue: event.venue,
      heroImage,
      gallery: (event.gallery || [])
        .map((image) => asImage(image, event.title))
        .filter((image): image is ContentImage => Boolean(image)),
      summary: event.summary,
      challenge: event.challenge,
      execution: event.execution,
      deliverables: event.deliverables || [],
      featured: Boolean(event.featured),
      sortOrder: event.sortOrder ?? 99,
    });
  }

  return mapped.length ? mapped : seedEvents;
}

export async function getEventBySlug(slug: string): Promise<EventItem | undefined> {
  const events = await getEvents();
  return events.find((event) => event.slug === slug);
}

export async function getServices(): Promise<ServiceItem[]> {
  const remote = await fetchSanity<ServiceItem[]>(serviceQuery);
  const services = remote?.length ? remote : seedServices;
  const ideation = seedServices.find((service) => service.slug === "ideation-concept-development");
  const withIdeation =
    ideation && !services.some((service) => service.slug === ideation.slug)
      ? [ideation, ...services]
      : services;
  return withIdeation
    .map((service) => ({
      ...service,
      description: currentWording(service.description),
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getFaqs(): Promise<FaqItem[]> {
  const remote = await fetchSanity<FaqItem[]>(faqQuery);
  const faqs = remote?.length ? remote : seedFaqs;
  // Shown until the CMS holds a question with the same wording.
  const extra = addedFaqs.filter((added) => !faqs.some((faq) => faq.question === added.question));
  return [...faqs, ...extra].map((faq) => ({
    ...faq,
    answer: currentWording(faq.answer),
  }));
}

export function relatedEvents(events: EventItem[], current: EventItem, limit = 3) {
  const sameCategory = events.filter(
    (event) => event.slug !== current.slug && event.category === current.category,
  );
  const others = events.filter(
    (event) => event.slug !== current.slug && event.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}
