import { COMPANY } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={COMPANY.whatsappUrl}
      className="fixed bottom-4 right-4 z-40 bg-ink px-3 py-2 font-editorial text-xs font-semibold text-white md:px-4 md:py-3 md:text-sm"
      target="_blank"
      rel="noreferrer"
    >
      WhatsApp Jvish
    </a>
  );
}
