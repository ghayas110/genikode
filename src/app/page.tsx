import ContactPanel from "@/components/ContactPanel";
import Faq from "@/components/Faq";
import Founders from "@/components/Founders";
import GoogleReviews from "@/components/GoogleReviews";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import JsonLd from "@/components/JsonLd";
import SelectedWork from "@/components/SelectedWork";
import ServicesOverview from "@/components/ServicesOverview";
import BuildMarquee from "@/components/home/BuildMarquee";
import Manifesto from "@/components/home/Manifesto";
import MotionRoot from "@/components/home/MotionRoot";
import SmoothScroll from "@/components/home/SmoothScroll";
import { homeFaqs } from "@/data/faqs";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://genikode.com",
  }
};

export default function Home() {
  return (
    <SmoothScroll>
      <main>
        <JsonLd />
        <Hero />
        <MotionRoot>
          <Manifesto />
          <SelectedWork />
          <GoogleReviews />
          <BuildMarquee />
          <ServicesOverview />
          <Founders />
          <HowItWorks />
        </MotionRoot>
        <Faq items={homeFaqs} />
        <ContactPanel />
      </main>
    </SmoothScroll>
  );
}
