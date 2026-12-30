import { COMPANY } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={COMPANY.whatsappUrl}
      className="btn btn-yellow fixed bottom-4 right-6 z-40 px-3 py-2 text-xs md:px-4 md:py-3 md:text-sm"
      target="_blank"
      rel="noreferrer"
    >
      WhatsApp Jvish
    </a>
  );
}
