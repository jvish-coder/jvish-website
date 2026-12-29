import Script from "next/script";
import { googleTagIds } from "@/lib/google-ids";

export function Analytics() {
  const { adsId, ga4Id } = googleTagIds();
  const primaryId = ga4Id || adsId;
  if (!primaryId) return null;

  const configs = [ga4Id, adsId]
    .filter(Boolean)
    .map((id) => `window.gtag('config', '${id}');`)
    .join("\n");

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${primaryId}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function gtag(){window.dataLayer.push(arguments);};
window.gtag('js', new Date());
${configs}`}
      </Script>
    </>
  );
}
