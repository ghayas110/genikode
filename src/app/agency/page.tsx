import AgencyHero from "@/components/AgencyHero";
import AgencyTeam from "@/components/AgencyTeam";
import AgencyVision from "@/components/AgencyVision";
import CtaBand from "@/components/CtaBand";
import { Metadata } from "next";
import { withOg } from "@/data/site";

export const metadata: Metadata = {
  title: "About Genikode – Software Development Company",
  description: "Genikode is a software development company building websites, mobile apps and custom software for clients worldwide. Meet the team and how we work.",
  openGraph: withOg({
    title: "About Genikode | Software Development Company",
    description: "A software development company building websites, mobile apps and custom software for clients worldwide.",
    url: "https://genikode.com/agency",
  }),
  alternates: {
    canonical: "https://genikode.com/agency",
  }
};

export default function AgencyPage() {
  return (
    <main>
      <AgencyHero />
      <AgencyTeam />
      <AgencyVision />
      <CtaBand />
    </main>
  );
}
