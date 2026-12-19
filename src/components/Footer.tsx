import Link from "next/link";
import Image from "next/image";
import LocationMap from "@/components/LocationMap";
import { EMAIL, PHONE, WHATSAPP_URL } from "@/data/site";

const groups = [
  {
    heading: "Services",
    links: [
      { name: "Web Development", href: "/web-development" },
      { name: "Mobile App Development", href: "/mobile-app-development" },
      { name: "Services & Pricing", href: "/services" },
      { name: "Hire a Developer", href: "/hire-developers" },
      { name: "Industries", href: "/industries" },
    ],
  },
  {
    heading: "Company",
    links: [
      { name: "Home", href: "/" },
      { name: "Our Agency", href: "/agency" },
      { name: "Founder", href: "/founder" },
      { name: "Team", href: "/team" },
      { name: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { name: "Portfolio", href: "/work" },
      { name: "Case Studies", href: "/case-studies" },
      { name: "Blog", href: "/blog" },
      { name: "Software Costs", href: "/software-cost" },
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Use", href: "/terms" },
    ],
  },
];

const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/genikode/" },
  { name: "Instagram", href: "https://www.instagram.com/thegenikode/" },
  { name: "X", href: "https://x.com/genikode" },
];

const linkClass =
  "inline-flex min-h-11 items-center text-body transition-colors hover:text-brand md:min-h-9";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-mist text-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-12 pt-16 md:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-20">
        <div className="lg:col-span-5">
          <Link href="/" aria-label="Genikode home" className="inline-block">
            <Image src="/logo-dark.png" alt="Genikode" width={640} height={119} sizes="170px" className="h-auto w-[164px]" />
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed text-body">
            A founder-led software studio building websites, mobile apps and custom software for businesses worldwide.
          </p>

          {/* NAP: name, address, phone. Matches the LocalBusiness schema. */}
          <address className="mt-6 max-w-sm not-italic leading-relaxed text-body">
            <p className="font-semibold text-ink">Genikode</p>
            <p>
              A-12, Sector X-8, Gulshan-e-Maymar,
              <br />
              Karachi, Sindh, Pakistan
            </p>
            <p className="mt-2 flex flex-col items-start">
              <a href={PHONE.href} className={linkClass}>{PHONE.label}</a>
              <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>Chat on WhatsApp</a>
            </p>
          </address>
          <LocationMap height={170} className="mt-6 max-w-sm" />
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-7">
          {groups.map((g) => (
            <nav key={g.heading} aria-label={g.heading}>
              <h2 className="font-semibold">{g.heading}</h2>
              <ul className="mt-3">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>{l.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Social profiles">
            <h2 className="font-semibold">Follow</h2>
            <ul className="mt-3">
              {socials.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{l.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-10">
        <p className="border-t border-line pt-6 text-sm text-quiet">
          © {new Date().getFullYear()} Genikode. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
