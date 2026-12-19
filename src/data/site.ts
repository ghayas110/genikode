import type { Metadata } from "next";

// Shared site constants.
export const BASE_URL = "https://genikode.com";

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/** Default share image (1200x630) used when a page has no image of its own. */
export const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Genikode Official Banner",
};

/**
 * Page Open Graph tags. Next.js replaces the root layout's openGraph object
 * instead of merging it, so a page that sets only title/description/url loses
 * og:type, og:image and og:site_name. This fills those back in; anything the
 * page passes (type "article", its own images) wins.
 */
export function withOg(og: OpenGraph): OpenGraph {
  return {
    type: "website",
    siteName: "Genikode",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
    ...og,
  } as OpenGraph;
}

// Google Calendar appointment page for free consultations. Bookings land here
// directly, so they don't depend on the contact-form email API.
export const BOOKING_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0hcu4p_LLATLlT5yM1Q3eSxMNjJGa1prIZn_shDrxOfNtoCCOhugrMgRnFDFwTh0AXJFTGMvNJ";

// Linked directly to where wa.me redirects, so the site doesn't link to a
// redirect (flagged by Ahrefs). Opens the app on phones, WhatsApp Web elsewhere.
export const WHATSAPP_URL = "https://api.whatsapp.com/send/?phone=923002661456";
export const PHONE = { label: "+92 300 2661456", href: "tel:+923002661456" };
export const EMAIL = "info@genikode.com";

/**
 * Page <title>. The root layout appends " | Genikode"; drop that suffix when the
 * result would pass ~60 characters and be cut off in search results.
 */
export function pageTitle(title: string): string | { absolute: string } {
  return `${title} | Genikode`.length > 60 ? { absolute: title } : title;
}

/** Trim a description to <= max chars on a sentence or word boundary. */
export function trimDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  // Prefer ending on a full sentence that fits.
  const sentences = clean.match(/[^.!?]+[.!?]+/g) ?? [];
  let out = "";
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  if (out.trim().length >= 80) return out.trim();
  // Otherwise cut on a word boundary and add an ellipsis.
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—–-]$/, "") + "…";
}
