import Link from "next/link";
import { BOOKING_URL } from "@/data/site";

/** Closing call to action shared by every inner page. */
export default function CtaBand({
  heading = "Tell us what you want to build",
  text = "Get a fixed quote in US dollars, with clear milestones and no obligation.",
}: {
  heading?: string;
  text?: string;
}) {
  return (
    <section className="border-t border-line bg-brand-soft">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 md:px-8 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{heading}</h2>
          <p className="mt-3 text-lg leading-relaxed text-body">{text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn btn-primary !px-7">Get a free quote</Link>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary !px-7">
            Book a free call
          </a>
        </div>
      </div>
    </section>
  );
}
