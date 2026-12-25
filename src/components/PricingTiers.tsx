import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { formatTierPrice, type ServicePricing } from "@/data/pricing";

/** Renders a service's USD price tiers. Server component — fully crawlable. */
export default function PricingTiers({
  pricing,
  heading,
  showLink = false,
}: {
  pricing: ServicePricing;
  heading?: string;
  showLink?: boolean;
}) {
  const cols =
    pricing.tiers.length >= 3 ? "md:grid-cols-3" : pricing.tiers.length === 2 ? "md:grid-cols-2" : "md:grid-cols-1 max-w-xl";

  return (
    <div>
      {heading && (
        <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div>
            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">{heading}</h3>
            <p className="text-body mt-2 max-w-2xl">{pricing.summary}</p>
          </div>
          {showLink && (
            <Link href={pricing.href} className="inline-flex items-center gap-1 text-sm text-body hover:text-brand">
              Learn more <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      )}
      <div className={`grid grid-cols-1 ${cols} gap-4`}>
        {pricing.tiers.map((t) => (
          <div key={t.name} className="flex flex-col rounded-2xl border border-line bg-mist p-7">
            <p className="text-sm font-semibold text-body">{t.name}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{formatTierPrice(t)}</p>
            {t.timeline && <p className="mt-1 text-sm text-quiet">Typical timeline: {t.timeline.replace(/\s*–\s*/g, " to ")}</p>}
            <p className="mt-4 text-body leading-relaxed">{t.bestFor}</p>
            <ul className="mt-5 space-y-2.5 text-body">
              {t.includes.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check className="w-4 h-4 mt-1 shrink-0 text-brand" />
                  <span>{item.replace(/\s*–\s*/g, " to ")}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
