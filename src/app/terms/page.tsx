import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { BASE_URL, EMAIL, withOg } from "@/data/site";

const PAGE_URL = `${BASE_URL}/terms`;
const description =
  "The terms for using genikode.com: prices and quotes, our content, links to other sites, and the Google Maps content shown on some pages.";

export const metadata: Metadata = {
  title: "Terms of Use",
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: withOg({ title: "Terms of Use | Genikode", description, url: PAGE_URL }),
};

const External = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link">{children}</a>
);

const sections: { heading: string; body: ReactNode }[] = [
  {
    heading: "About these terms",
    body: (
      <p>
        These terms cover your use of genikode.com, the website of Genikode, a software studio based in Karachi, Pakistan. By using the website, you agree to them. If you do not agree, please do not use the website.
      </p>
    ),
  },
  {
    heading: "Project work has its own agreement",
    body: (
      <p>
        These terms cover the website only. If you hire Genikode, the scope, price, payment, ownership and support for your project are set out in the written quote or agreement for that project. If the two differ, the project agreement applies to your project.
      </p>
    ),
  },
  {
    heading: "Prices and quotes",
    body: (
      <p>
        Prices on this website are typical ranges in US dollars. They help you plan and are not a binding offer. Your price is the one in the written quote you accept.
      </p>
    ),
  },
  {
    heading: "Guides and articles",
    body: (
      <p>
        Our articles give general information. They are not legal, financial or technical advice for your situation. Prices and facts about other companies can change after we publish them, so check with the company before you decide.
      </p>
    ),
  },
  {
    heading: "Using the website fairly",
    body: (
      <>
        <p>Please do not:</p>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>send false, harmful or unlawful content through our forms;</li>
          <li>try to break into, overload or damage the website;</li>
          <li>send automated or bulk messages through our forms or chat;</li>
          <li>pretend to be another person or business.</li>
        </ul>
      </>
    ),
  },
  {
    heading: "Our content",
    body: (
      <p>
        The text, design and Genikode logo on this website belong to Genikode unless stated otherwise. You may link to our pages and quote short parts with a link to the source. Client names, logos and product images belong to their owners.
      </p>
    ),
  },
  {
    heading: "Google Maps and Google reviews",
    body: (
      <>
        <p>
          Some parts of this website show content from Google Maps, such as our office map and Google reviews. By using these parts, you also agree to the{" "}
          <External href="https://policies.google.com/terms">Google Terms of Service</External> and the{" "}
          <External href="https://maps.google.com/help/terms_maps/">Google Maps Terms of Service</External>. The{" "}
          <External href="https://policies.google.com/privacy">Google Privacy Policy</External> explains how Google handles your data.
        </p>
        <p className="mt-4">
          Google reviews are written by the people who posted them. They are their own opinions, not statements by Genikode.
        </p>
      </>
    ),
  },
  {
    heading: "Links to other websites",
    body: (
      <p>
        We link to client websites, sources and services run by others, such as our booking calendar. We do not control them and are not responsible for their content or how they handle your data.
      </p>
    ),
  },
  {
    heading: "Availability and responsibility",
    body: (
      <p>
        We work to keep the website correct and online, but we cannot promise that it will always be available or free of errors. As far as the law allows, Genikode is not responsible for losses caused by relying on the website or by the website being unavailable. Nothing in these terms removes rights that the law gives you.
      </p>
    ),
  },
  {
    heading: "Privacy",
    body: (
      <p>
        Our <Link href="/privacy-policy" className="link">Privacy Policy</Link> explains what information we collect and how we use it.
      </p>
    ),
  },
  {
    heading: "Changes to these terms",
    body: (
      <p>
        We may update these terms. The date at the top shows when they last changed, and the version on this page is the one that applies.
      </p>
    ),
  },
  {
    heading: "Contact",
    body: (
      <p>
        Questions about these terms? Email <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a> or use our <Link href="/contact" className="link">contact page</Link>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <main className="py-12 md:py-20">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Terms of Use</h1>
        <p className="mt-6 text-lg text-body md:text-xl">
          Effective Date: <time dateTime="2026-12-12">December 12, 2026</time>
        </p>
        <div className="mt-14 space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="mb-3 text-2xl font-bold">{s.heading}</h2>
              <div className="max-w-[70ch] leading-relaxed text-body">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
