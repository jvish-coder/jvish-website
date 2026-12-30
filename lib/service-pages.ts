import type { EventCategory, EventItem, ServiceItem } from "@/lib/types";

// The project pages shown on each service page.
const PROJECTS: Record<string, string[]> = {
  "mall-roadshows-concourse-activations": [
    "ginvera-guardian-reset-movement",
    "ebene-pr-launch-cny-roadshow-2026",
    "comvita-brand-roadshow",
  ],
  "mass-walkathons-sports-events": [
    "fitarch-walkathon-2026",
    "ebene-ihh-sky-race-2026",
    "ebene-community-walkathon-2025",
  ],
  "pr-product-launches": [
    "ebene-pr-launch-cny-roadshow-2026",
    "syahirah-pr-launch-roadshow-2026",
    "goldbell-forklift-brand-launch-2026",
    "ginvera-guardian-reset-movement",
  ],
  "corporate-conferences-brand-experiences": [
    "goldbell-forklift-brand-launch-2026",
    "bimage-exhibition-booth",
    "power-of-life-private-dinner",
    "ventamin-community-appreciation",
    "on-ground-coordination-support",
  ],
};

// A project added later, not listed above, goes by its category.
const BY_CATEGORY: Record<EventCategory, string> = {
  "mall-roadshows-pr-launches": "mall-roadshows-concourse-activations",
  "mass-sports-activations": "mass-walkathons-sports-events",
  "corporate-brand-events": "corporate-conferences-brand-experiences",
};

function serviceSlugs(event: EventItem) {
  const listed = Object.keys(PROJECTS).filter((slug) => PROJECTS[slug].includes(event.slug));
  return listed.length ? listed : [BY_CATEGORY[event.category]];
}

export function servicesForEvent(services: ServiceItem[], event: EventItem) {
  const slugs = serviceSlugs(event);
  return services.filter((service) => slugs.includes(service.slug));
}

export function eventsForService(events: EventItem[], service: ServiceItem) {
  return events.filter((event) => serviceSlugs(event).includes(service.slug));
}
