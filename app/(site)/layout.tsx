import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { TrackingClicks } from "@/components/TrackingClicks";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { getSiteSettings } from "@/lib/content";
import { organizationJsonLd } from "@/lib/seo";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <>
      <JsonLd data={organizationJsonLd(settings)} />
      <Analytics />
      <TrackingClicks />
      <Header />
      <main className="band-paper puzzle-texture flex-1 pb-20">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
