export type EventCategory =
  | "mall-roadshows-pr-launches"
  | "mass-sports-activations"
  | "corporate-brand-events";

export type ContentImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type EventItem = {
  title: string;
  slug: string;
  client: string;
  category: EventCategory;
  categoryLabel: string;
  dateLabel?: string;
  venue?: string;
  heroImage: ContentImage;
  gallery: ContentImage[];
  summary: string;
  challenge: string;
  execution: string;
  deliverables: string[];
  featured: boolean;
  sortOrder: number;
};

export type ServiceItem = {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  deliverables: string[];
  iconKey: string;
  sortOrder: number;
};

export type FaqItem = {
  question: string;
  answer: string;
  sortOrder: number;
};

export type SiteSettings = {
  companyName: string;
  tagline: string;
  email: string;
  whatsapp: string;
  instagramUrl: string;
  ga4MeasurementId?: string;
  heroHeadline: string;
  heroSubheadline: string;
};

export type BrandMark = {
  name: string;
  logoSrc?: string;
};

export const EVENT_FILTERS: { id: "all" | EventCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "mall-roadshows-pr-launches", label: "Mall Roadshows & PR Launches" },
  { id: "mass-sports-activations", label: "Mass & Sports Activations" },
  { id: "corporate-brand-events", label: "Corporate & Brand Events" },
];
