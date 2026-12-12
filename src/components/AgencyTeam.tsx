import Image from "next/image";
import Link from "next/link";

const team = [
  {
    id: "ghayas",
    name: "Ghayas Ali",
    role: "Founder and CEO",
    description: "Ghayas Ali orchestrates creative strategy and production for high-growth organizations and enterprise partners. He bridges the gap between ambitious visual concepts and operational reality, driving projects from direction to delivery. Trusted to execute in high-stakes environments, he brings the structure required to turn digital initiatives into commercial impact.",
    image: "/images/team/ghayas.png"
  },
  {
    id: "kisa",
    name: "Kisa Ghayas",
    role: "Co-Founder and CTO",
    description: "Kisa operates across major technical markets, contributing to work built for global visibility and commercial impact. She works alongside creative and engineering teams to move projects from direction to delivery, supporting technical platforms where precision, judgment, and reliability matter.",
    image: "/images/team/kisa.png"
  }
];

export default function AgencyTeam() {
  return (
    <section aria-labelledby="team-heading" className="border-t border-line bg-mist py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="team-heading" className="text-3xl font-semibold tracking-tight md:text-5xl">Who you&apos;ll work with</h2>
        <ul className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-2">
          {team.map((member) => (
            <li key={member.id} className="grid content-start gap-6 sm:grid-cols-[13rem_1fr]">
              <div className="relative aspect-[4/5] w-full max-w-[16rem] overflow-hidden rounded-2xl bg-brand-soft">
                <Image src={member.image} alt={member.name} fill sizes="256px" className="object-cover object-top" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">{member.name}</h3>
                <p className="mt-1 text-body">{member.role}</p>
                <p className="mt-4 leading-relaxed text-body">{member.description}</p>
                {member.id === "ghayas" && (
                  <Link href="/founder" className="link mt-3 inline-flex min-h-11 items-center">Read full bio</Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
