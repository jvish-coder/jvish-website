import { googleAdsId, googleAdsLeadLabel } from "@/lib/google-ids";

type Gtag = (...args: unknown[]) => void;

function getGtag(): Gtag | null {
  if (typeof window === "undefined") return null;
  const gtag = (window as Window & { gtag?: Gtag }).gtag;
  return typeof gtag === "function" ? gtag : null;
}

export function track(event: string, params?: Record<string, string | number>) {
  const gtag = getGtag();
  if (!gtag) return;
  gtag("event", event, params ?? {});
}

export function trackBriefStep(step: number) {
  track("brief_step", { step });
}

export function trackLead(eventType: string, method: "whatsapp" | "email" | "enquiry") {
  track("generate_lead", {
    event_type: eventType,
    method,
  });

  const adsId = googleAdsId();
  const leadLabel = googleAdsLeadLabel();
  if (!adsId || !leadLabel) return;

  const gtag = getGtag();
  if (!gtag) return;
  gtag("event", "conversion", { send_to: `${adsId}/${leadLabel}` });
}
