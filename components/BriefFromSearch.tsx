"use client";

import { useSearchParams } from "next/navigation";
import { BriefBuilder } from "@/components/BriefBuilder";

export function BriefFromSearch() {
  const params = useSearchParams();
  const event = params.get("event");
  const notes = event ? `Planning a similar activation: ${event}` : "";

  return (
    <BriefBuilder
      initialType={params.get("type") || undefined}
      initialNotes={notes}
    />
  );
}
