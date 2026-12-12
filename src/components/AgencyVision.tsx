import Link from "next/link";
import { ArrowRight } from "lucide-react";

const capabilities = [
  { title: "Experience Strategy & Design", link: "/service/strategy" },
  { title: "3D Visualisation", link: "/service/3d-visualisation" },
  { title: "Rapid Concept Prototyping", link: "/service/prototyping" },
  { title: "Motion & Production", link: "/service/motion" },
  { title: "Website & App Experience", link: "/web-development" },
];

const values = ["Creatively curious", "Freedom to lead", "Design excellence"];

export default function AgencyVision() {
  return (
    <section className="border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="max-w-4xl text-pretty text-2xl font-medium leading-snug tracking-tight md:text-4xl">
          Our work is grounded in research and experimentation. We help brands make sense of emerging technologies and
          turn them into clear, purposeful experiences that stay with people.
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-body">
          Everything we create is built in close collaboration with our clients and agency partners, working together to
          bring ideas to life with clarity and intention.
        </p>

        <div className="mt-16 grid gap-14 md:mt-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Our mission and values</h2>
            <p className="mt-5 leading-relaxed text-body md:text-lg">
              At Genikode, we design to champion the people behind the brands. We focus on solving real challenges so we
              can build better products and more human experiences. We believe in making a meaningful contribution through
              collaboration, care and craft, standing alongside our clients as partners and advocates.
            </p>
            <ul className="mt-8 grid gap-3">
              {values.map((value) => (
                <li key={value} className="rounded-2xl bg-brand-soft px-6 py-5 text-xl font-semibold tracking-tight">
                  {value}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Capabilities</h2>
            <ul className="mt-5 divide-y divide-line">
              {capabilities.map((c) => (
                <li key={c.title}>
                  <Link href={c.link} className="group flex min-h-16 items-center justify-between gap-4 py-4 text-lg font-medium hover:text-brand md:text-xl">
                    {c.title}
                    <ArrowRight className="h-5 w-5 shrink-0 text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
