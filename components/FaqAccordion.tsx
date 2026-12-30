import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  return (
    <div className="mx-auto grid max-w-3xl gap-4 pr-3">
      {faqs.map((faq, index) => (
        <details
          key={faq.question}
          className="puzzle-card px-5 py-2"
          style={{ ["--tab" as string]: ["#19b8a6", "#ff8c42", "#bfc5ff", "#f2481d"][index % 4] }}
        >
          <summary className="cursor-pointer list-none py-4 font-display text-xl font-extrabold tracking-[-0.03em] text-ink">
            {faq.question}
          </summary>
          <p className="pb-5 text-sm leading-7 text-ink">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
