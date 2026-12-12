import { BOOKING_URL } from "@/data/site";

const steps = [
  { title: "Free call", desc: "Tell us what you want to build and what problem it solves. Bring examples you like." },
  { title: "Fixed quote", desc: "You get the scope, the timeline and one price in US dollars before any work starts." },
  { title: "Build in milestones", desc: "You see progress every week and pay as each agreed milestone is delivered." },
  { title: "Launch and support", desc: "We put it live, hand everything over, and stay available for updates." },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="process-heading" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="process-heading" className="text-3xl font-semibold tracking-tight md:text-5xl">
          From first call to launch
        </h2>
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.title} className="border-t-2 border-brand pt-5">
              <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{s.desc}</p>
            </li>
          ))}
        </ol>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-12">
          Book a free call
        </a>
      </div>
    </section>
  );
}
