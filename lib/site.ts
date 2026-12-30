export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://jvish.my";

export const OG_IMAGE_PATH = "/images/og-jvish-2026.jpg";
export const OG_IMAGE_ALT =
  "Jvish founders Joey Ong and Jinny Liu — We piece it together. In person.";

export const COMPANY = {
  legalName: "Jvish Sdn Bhd",
  shortName: "Jvish",
  alternateName: "Jvish",
  email: "hello@jvish.my",
  whatsappDisplay: "+60 10-826 1534",
  whatsappE164: "60108261534",
  whatsappUrl: "https://wa.me/60108261534",
  instagramUrl: "https://www.instagram.com/jvishevent/",
  instagramHandle: "@jvishevent",
  addressLine:
    "3, Jalan Tembaga, SD5/2C, Bandar Sri Damansara, 52200 Kuala Lumpur, Wilayah Persekutuan, Malaysia",
  streetAddress: "3, Jalan Tembaga, SD5/2C, Bandar Sri Damansara",
  postalCode: "52200",
  locality: "Kuala Lumpur",
  region: "Wilayah Persekutuan",
  country: "MY",
  foundingDate: "2021-03",
  founders: [
    {
      name: "Joey Ong",
      role: "Co-Founder, Business Development",
    },
    {
      name: "Jinny Liu",
      role: "Co-Founder, Operations",
    },
  ],
} as const;

export function whatsappHref(message: string) {
  return `${COMPANY.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

