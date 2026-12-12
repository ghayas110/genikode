"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import type { GoogleReview, GoogleReviews } from "@/lib/googleReviews";

const newTab = { target: "_blank", rel: "noopener noreferrer" };

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span role="img" aria-label={`${full} out of 5 stars`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={`h-4 w-4 ${n <= full ? "fill-brand text-brand" : "text-edge"}`} />
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <li className="mb-5 break-inside-avoid rounded-2xl border border-line bg-surface p-6">
      <div className="flex items-center gap-3">
        {review.photoUrl && (
          // Plain <img>: next/image would store a copy of the photo, which Google doesn't allow.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={review.photoUrl} alt="" width={40} height={40} loading="lazy" referrerPolicy="no-referrer" className="h-10 w-10 shrink-0 rounded-full" />
        )}
        <div className="min-w-0">
          {review.authorUrl ? (
            <a href={review.authorUrl} {...newTab} className="block truncate font-semibold hover:text-brand">{review.author}</a>
          ) : (
            <span className="block truncate font-semibold">{review.author}</span>
          )}
          <span className="block text-sm text-quiet">{review.when}</span>
        </div>
      </div>
      <div className="mt-4">
        <Stars rating={review.rating} />
      </div>
      {review.text && <p className="mt-3 line-clamp-6 whitespace-pre-line leading-relaxed text-body">{review.text}</p>}
      {review.url && (
        <a
          href={review.url}
          {...newTab}
          aria-label={`Read the review by ${review.author} on Google Maps`}
          className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-brand hover:underline hover:underline-offset-4"
        >
          Read on Google Maps
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </li>
  );
}

export default function GoogleReviewsList({ pageUrl }: { pageUrl: string }) {
  const section = useRef<HTMLElement>(null);
  const [data, setData] = useState<GoogleReviews | null>(null);
  const [failed, setFailed] = useState(false);

  // Ask Google only when a visitor gets near this section: every request counts towards the quota.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const abort = new AbortController();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        fetch("/api/google-reviews", { signal: abort.signal, cache: "no-store" })
          .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
          .then(setData)
          .catch(() => {
            if (!abort.signal.aborted) setFailed(true);
          });
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      abort.abort();
    };
  }, []);

  // The profile is connected but has no reviews yet.
  if (data && data.total === 0) return null;

  const loading = !data && !failed;

  return (
    <section ref={section} aria-labelledby="reviews-heading" aria-busy={loading} className="border-t border-line bg-mist py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 id="reviews-heading" className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            Genikode reviews on Google
          </h2>
          {data && (
            <p className="mt-6 flex items-baseline gap-3">
              <span className="text-5xl font-semibold tracking-tight">{data.rating.toFixed(1)}</span>
              <span className="text-body">
                out of 5, from {data.total.toLocaleString("en-US")} {data.total === 1 ? "review" : "reviews"}
              </span>
            </p>
          )}
          {failed && (
            <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-body">
              The reviews could not be loaded here. You can read them on Google.
            </p>
          )}
          <a href={data?.url ?? pageUrl} {...newTab} className="btn btn-secondary mt-6">
            See all reviews
          </a>
        </div>

        {!failed && (
          <div className="lg:col-span-8">
            {loading ? (
              <div aria-hidden="true" className="grid gap-5 sm:grid-cols-2">
                {[0, 1, 2, 3].map((n) => (
                  <div key={n} className={`h-56 rounded-2xl border border-line bg-surface motion-safe:animate-pulse ${n > 1 ? "hidden sm:block" : ""}`} />
                ))}
              </div>
            ) : (
              data && (
                <>
                  {data.reviews.length > 0 && (
                    <ul className={data.reviews.length > 1 ? "gap-5 sm:columns-2" : "max-w-xl"}>
                      {data.reviews.map((r) => (
                        <ReviewCard key={r.id} review={r} />
                      ))}
                    </ul>
                  )}
                  <p className="text-sm text-[#5e5e5e]">
                    Source: <span translate="no">Google Maps</span>. Up to five reviews, ordered by relevance by Google.
                  </p>
                </>
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
}
