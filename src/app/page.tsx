import ContactPanel from "@/components/ContactPanel";
import Faq from "@/components/Faq";
import Founders from "@/components/Founders";
import GoogleReviews from "@/components/GoogleReviews";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import JsonLd from "@/components/JsonLd";
import SelectedWork from "@/components/SelectedWork";
import ServicesOverview from "@/components/ServicesOverview";
import StartingPrices from "@/components/StartingPrices";
import { homeFaqs } from "@/data/faqs";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://genikode.com",
  }
};

export default function Home() {
  return (
    <main>
      <JsonLd />
      <Hero />
      <StartingPrices />
      <SelectedWork />
      <GoogleReviews />
      <ServicesOverview />
      <Founders />
      <HowItWorks />
      <Faq items={homeFaqs} />
      <ContactPanel />
    </main>
  );
}
