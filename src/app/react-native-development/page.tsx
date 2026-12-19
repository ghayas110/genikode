import type { Metadata } from "next";
import AnswerPage from "@/components/AnswerPage";
import { answerPages } from "@/data/answerPages";
import { withOg } from "@/data/site";

const data = answerPages["react-native-development"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  alternates: { canonical: `https://genikode.com/${data.slug}` },
  openGraph: withOg({
    title: data.metaTitle,
    description: data.metaDescription,
    url: `https://genikode.com/${data.slug}`,
  }),
};

export default function ReactNativeDevelopmentPage() {
  return <AnswerPage data={data} />;
}
