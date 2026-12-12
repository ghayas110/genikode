import { NextResponse } from "next/server";
import { fetchGoogleReviews, reviewsPageUrl } from "@/lib/googleReviews";

export const dynamic = "force-dynamic";

// Google doesn't allow reviews to be cached, so neither the server nor the browser keeps them.
const headers = { "Cache-Control": "no-store" };

export async function GET(req: Request) {
  if (!reviewsPageUrl()) {
    return NextResponse.json({ message: "Reviews are not set up." }, { status: 404, headers });
  }
  // Each call counts towards the Google quota, so other websites can't use this endpoint.
  if (req.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ message: "Not allowed." }, { status: 403, headers });
  }
  try {
    return NextResponse.json(await fetchGoogleReviews(), { headers });
  } catch (error) {
    console.error("Google reviews:", error instanceof Error ? error.message : error);
    return NextResponse.json({ message: "Reviews could not be loaded." }, { status: 502, headers });
  }
}
