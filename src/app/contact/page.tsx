import ContactPanel from "@/components/ContactPanel";
import LocationMap, { MAPS_LINK } from "@/components/LocationMap";
import { EMAIL, PHONE, withOg } from "@/data/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us – Get a Free Project Quote",
  description: "Tell us about your website, app or software project. Free consultation and a clear USD quote, wherever you are in the world.",
  openGraph: withOg({
    title: "Contact Genikode | Elite Digital Agency",
    description: "Let's chat and build something beautiful. Start a project with Genikode today.",
    url: "https://genikode.com/contact",
  }),
  alternates: {
    canonical: "https://genikode.com/contact",
  }
};

export default function ContactPage() {
  return (
    <main>
      <ContactPanel as="h1" />

      <section aria-labelledby="office-heading" className="border-t border-line bg-mist py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-5 md:items-center md:px-8">
          <div className="md:col-span-2">
            <h2 id="office-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">Our office</h2>
            <address className="mt-4 not-italic leading-relaxed text-body">
              <p>
                A-12, Sector X-8, Gulshan-e-Maymar,
                <br />
                Karachi, Sindh, Pakistan
              </p>
              <p className="mt-2 flex flex-col items-start">
                <a href={PHONE.href} className="inline-flex min-h-11 items-center hover:text-brand">{PHONE.label}</a>
                <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center hover:text-brand">{EMAIL}</a>
              </p>
            </address>
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-4">
              Get directions
            </a>
          </div>
          <div className="md:col-span-3">
            <LocationMap height={320} />
          </div>
        </div>
      </section>
    </main>
  );
}
