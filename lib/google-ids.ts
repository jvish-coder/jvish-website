function clean(value: string | undefined) {
  return value?.trim() ?? "";
}

function safeId(value: string, prefix: string) {
  if (!value.toUpperCase().startsWith(prefix)) return "";
  if (!/^[A-Za-z0-9-]+$/.test(value)) return "";
  return value;
}

export function googleAdsId() {
  return safeId(clean(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID), "AW-");
}

export function ga4Id() {
  return safeId(clean(process.env.NEXT_PUBLIC_GA4_ID), "G-");
}

export function googleAdsLeadLabel() {
  const label = clean(process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL);
  return /^[A-Za-z0-9_-]+$/.test(label) ? label : "";
}

export function googleTagIds() {
  return {
    adsId: googleAdsId(),
    ga4Id: ga4Id(),
    leadLabel: googleAdsLeadLabel(),
  };
}
