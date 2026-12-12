import GoogleReviewsList from "./GoogleReviewsList";
import { reviewsPageUrl } from "@/lib/googleReviews";

/** Live Google reviews. Renders nothing until the Google keys are set (see lib/googleReviews.ts). */
export default function GoogleReviews() {
  const url = reviewsPageUrl();
  return url ? <GoogleReviewsList pageUrl={url} /> : null;
}
