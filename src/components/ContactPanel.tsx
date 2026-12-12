import { CalendarDays, Mail, MessageCircle, Phone } from "lucide-react";
import QuoteForm from "@/components/QuoteForm";
import { BOOKING_URL, EMAIL, PHONE, WHATSAPP_URL } from "@/data/site";

const channels = [
  { icon: MessageCircle, title: "WhatsApp", detail: "Send a message", href: WHATSAPP_URL, external: true },
  { icon: CalendarDays, title: "Book a free call", detail: "Pick a time that suits you", href: BOOKING_URL, external: true },
  { icon: Phone, title: "Call", detail: PHONE.label, href: PHONE.href },
  { icon: Mail, title: "Email", detail: EMAIL, href: `mailto:${EMAIL}` },
];

/**
 * The quote form with every direct way to reach us beside it. Used as the whole
 * first screen of /contact (as="h1") and as the last section of the homepage.
 */
export default function ContactPanel({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  const isPage = Heading === "h1";
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={isPage ? "pb-16 pt-8 md:pb-24 md:pt-12" : "bg-mist py-20 md:py-28"}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Heading
          id="contact-heading"
          className={`font-semibold tracking-tight text-balance ${isPage ? "text-4xl md:text-5xl" : "text-3xl md:text-5xl"}`}
        >
          Get a free quote
        </Heading>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-body">
          Tell us what you need and we&apos;ll reply with a fixed price in US dollars.
        </p>

        <div className="mt-8 grid items-start gap-6 md:mt-10 lg:grid-cols-12 lg:gap-10">
          <ul className="order-first grid grid-cols-2 gap-3 lg:order-last lg:col-span-4 lg:grid-cols-1">
            {channels.map(({ icon: Icon, title, detail, href, external }) => (
              <li key={title}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex h-full min-h-[4.5rem] flex-col gap-2 rounded-2xl border border-line bg-surface px-3 py-4 transition-colors hover:border-brand sm:flex-row sm:px-4 sm:items-center sm:gap-4 lg:p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold leading-snug">{title}</span>
                    <span className="block text-sm text-body [overflow-wrap:anywhere]">{detail}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-5 sm:p-8 lg:col-span-8">
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
