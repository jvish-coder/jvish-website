import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-line border-y border-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="py-2">
          <summary className="cursor-pointer list-none py-4 font-display text-xl font-extrabold tracking-[-0.03em] text-ink">
            {faq.question}
          </summary>
          <p className="pb-5 text-sm leading-7 text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
