import { ChevronDown } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqProps = {
  items: FaqItem[];
  heading?: string;
};

/**
 * Server component. Uses native <details>/<summary> so every answer is present
 * in the DOM (no JS required) — which is what AI crawlers and AEO need — and
 * emits FAQPage JSON-LD describing the same questions and answers.
 */
export default function Faq({ items, heading = "Frequently asked questions" }: FaqProps) {
  if (!items?.length) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section aria-label={heading} className="border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">{heading}</h2>

        <div className="mt-8 divide-y divide-line md:mt-12">
          {items.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold hover:text-brand md:text-xl [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="max-w-[68ch] pb-6 text-base leading-relaxed text-body md:text-lg">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}
