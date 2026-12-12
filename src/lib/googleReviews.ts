// Live Google reviews (Places API, New).
//
// Needs two server-side variables, in .env.local and in the hosting settings:
//   GOOGLE_PLACE_ID        the Google Business Profile's place ID
//   GOOGLE_PLACES_API_KEY  a key restricted to "Places API (New)"
// Until both are set, the reviews section does not appear on the site.
//
// Google's rules that shape this code:
//   - reviews must not be cached or stored, so every request goes to Google
//   - show the author's name, photo and profile link, and a link to each review
//   - say how the reviews are ordered, and credit "Google Maps"
// https://developers.google.com/maps/documentation/places/web-service/policies

export type GoogleReview = {
  id: string;
  author: string;
  authorUrl?: string;
  photoUrl?: string;
  rating: number;
  text: string;
  when: string;
  /** Opens this review on Google Maps. */
  url?: string;
};

export type GoogleReviews = {
  rating: number;
  total: number;
  reviews: GoogleReview[];
  url: string;
};

type PlacesResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  googleMapsLinks?: { reviewsUri?: string };
  reviews?: {
    name?: string;
    rating?: number;
    relativePublishTimeDescription?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    googleMapsUri?: string;
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  }[];
};

const FIELDS = "rating,userRatingCount,googleMapsUri,googleMapsLinks.reviewsUri,reviews";

const config = () => {
  const placeId = process.env.GOOGLE_PLACE_ID?.trim() ?? "";
  const key = process.env.GOOGLE_PLACES_API_KEY?.trim() ?? "";
  return /^[\w-]{10,}$/.test(placeId) && key ? { placeId, key } : null;
};

/** The public Google Maps page for the business, or null when reviews are not set up. */
export function reviewsPageUrl(): string | null {
  const c = config();
  return c && `https://www.google.com/maps/search/?api=1&query=Genikode&query_place_id=${c.placeId}`;
}

const https = (url?: string) => (url?.startsWith("https://") ? url : undefined);

/** Fetches the rating and up to five reviews. Throws if Google can't be reached or refuses. */
export async function fetchGoogleReviews(): Promise<GoogleReviews> {
  const c = config();
  if (!c) throw new Error("Google reviews are not set up.");

  const res = await fetch(`https://places.googleapis.com/v1/places/${c.placeId}?languageCode=en`, {
    headers: { "X-Goog-Api-Key": c.key, "X-Goog-FieldMask": FIELDS },
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
    throw new Error(`Google answered ${res.status}: ${body?.error?.message ?? "no details"}`);
  }

  const place = (await res.json()) as PlacesResponse;
  return {
    rating: place.rating ?? 0,
    total: place.userRatingCount ?? 0,
    url: https(place.googleMapsLinks?.reviewsUri) ?? https(place.googleMapsUri) ?? reviewsPageUrl()!,
    // Every review Google returns is shown, in Google's own order. Nothing is filtered by rating.
    reviews: (place.reviews ?? []).map((r, i) => ({
      id: r.name ?? String(i),
      author: r.authorAttribution?.displayName ?? "Google user",
      authorUrl: https(r.authorAttribution?.uri),
      photoUrl: https(r.authorAttribution?.photoUri),
      rating: r.rating ?? 0,
      text: (r.originalText?.text ?? r.text?.text ?? "").trim(),
      when: r.relativePublishTimeDescription ?? "",
      url: https(r.googleMapsUri),
    })),
  };
}
