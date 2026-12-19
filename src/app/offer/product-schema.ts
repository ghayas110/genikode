import { BASE_URL, DEFAULT_OG_IMAGE } from "@/data/site";
import { pricing } from "@/data/pricing";

// The $400 offer is the Starter Website tier, so the price comes from pricing.ts.
const starter = pricing.find((p) => p.id === "website-development")!.tiers[0];

// /offer sells one fixed-price package, so search engines read it as a product
// page; Product markup describes it (Ahrefs flagged it as missing).
export const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `${BASE_URL}/offer#product`,
  name: "Professional Business Website",
  description:
    "A professional, mobile-responsive business website of up to 5–7 pages, with custom design, complete design and development, 6 revisions and direct contact with the developer building it.",
  url: `${BASE_URL}/offer`,
  image: `${BASE_URL}${DEFAULT_OG_IMAGE.url}`,
  category: "Website design and development",
  brand: { "@type": "Brand", name: "Genikode" },
  offers: {
    "@type": "Offer",
    price: String(starter.min),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: `${BASE_URL}/offer`,
    seller: { "@id": `${BASE_URL}/#organization` },
  },
};
