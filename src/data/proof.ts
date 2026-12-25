// Real, live client work shown on blog posts as proof. Facts only: every line
// here is something a visitor can check on the live site or the case study.
// Demo projects (AJ Textiles, SwiftPOS, ServeOS, LoomERP, MediClinic) never go here.
import type { CategoryId } from "@/data/blog/types";

export type ProofItem = {
  name: string;
  kind: string;
  image: string;
  /** Live site, opened in a new tab. */
  href?: string;
  /** Internal case study. */
  caseStudy?: string;
};

const work = {
  faaslay: { name: "Faaslay", kind: "Clothing store with drops and cash on delivery", image: "/images/work/faaslay.jpg", href: "https://faaslay.com" },
  elite: { name: "Elite Super Mart", kind: "Grocery store with WhatsApp basket orders", image: "/images/work/elite-super-mart.jpg", href: "https://elite-super-mart.vercel.app" },
  tapedges: { name: "TapEdges", kind: "Smart card store with a design studio", image: "/images/work/tapedges.jpg", href: "https://tapedges.com" },
  arouse: { name: "Arouse Enterprises", kind: "Construction and interiors website", image: "/images/work/arouse-enterprises.jpg", href: "https://arouseenterprises.com" },
  cartonxpert: { name: "CartonXpert", kind: "Packaging factory website and ERP", image: "/images/work/cartonxpert.jpg", caseStudy: "/work/cartonxpert" },
  skylight: { name: "Skylight Ballroom", kind: "Ballroom and catering management", image: "/images/work/skylight-ballroom.jpg", href: "https://www.skylightballroom.com", caseStudy: "/work/skyline-ballroom" },
  sarah: { name: "Sarah Palace", kind: "Banquet hall management system", image: "/images/work/sarah-palace.jpg", caseStudy: "/work/sarah-palace" },
  papersdock: { name: "Papersdock", kind: "Learning platform for A-Level Computer Science", image: "/images/work/papersdock.jpg", href: "https://papersdock.com" },
  catering: { name: "Abdul Razzak Catering", kind: "Catering website and staff portal", image: "/images/work/abdul-razzak-catering.jpg", href: "https://abdulrazzakcatering.com" },
} satisfies Record<string, ProofItem>;

const BY_CATEGORY: Record<CategoryId, ProofItem[]> = {
  web: [work.faaslay, work.arouse, work.elite],
  apps: [work.papersdock, work.tapedges, work.catering],
  software: [work.cartonxpert, work.skylight, work.sarah],
  hiring: [work.papersdock, work.cartonxpert, work.faaslay],
};

/** Posts where a closer match than the category default exists. */
const BY_SLUG: Record<string, ProofItem[]> = {
  "pos-system-cost": [work.elite, work.faaslay, work.cartonxpert],
  "pos-total-cost-of-ownership": [work.elite, work.faaslay, work.cartonxpert],
  "inventory-management-software-cost": [work.elite, work.faaslay, work.cartonxpert],
  "ecommerce-website-cost": [work.faaslay, work.elite, work.tapedges],
  "landing-page-cost": [work.arouse, work.tapedges, work.faaslay],
  "web-app-development-cost": [work.papersdock, work.tapedges, work.cartonxpert],
  "saas-development-cost": [work.papersdock, work.tapedges, work.cartonxpert],
  "event-venue-booking-software": [work.skylight, work.sarah, work.catering],
  "booking-app-cost": [work.skylight, work.sarah, work.catering],
  "erp-development-cost": [work.cartonxpert, work.skylight, work.sarah],
  "custom-erp-vs-off-the-shelf": [work.cartonxpert, work.skylight, work.sarah],
};

export function proofFor(slug: string, category: CategoryId): ProofItem[] {
  return BY_SLUG[slug] ?? BY_CATEGORY[category];
}
