"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

function linkFromEvent(event: MouseEvent) {
  const target = event.target;
  if (!(target instanceof Element)) return null;
  return target.closest("a");
}

function eventForHref(href: string) {
  const value = href.trim().toLowerCase();
  if (value.startsWith("tel:")) return "phone_click";
  if (value.startsWith("mailto:")) return "email_click";
  if (
    value.includes("wa.me/") ||
    value.includes("api.whatsapp.com/") ||
    value.includes("whatsapp.com/")
  ) {
    return "whatsapp_click";
  }
  return null;
}

export function TrackingClicks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = linkFromEvent(event);
      const href = link?.getAttribute("href");
      if (!href) return;
      const name = eventForHref(href);
      if (name) track(name);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
